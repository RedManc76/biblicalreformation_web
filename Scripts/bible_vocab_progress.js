import { auth, db } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

/* =====================================================
   STORAGE KEYS
   ===================================================== */

const PROGRESS_KEY = "bibleVocabProgress";

const REVIEW_KEY = "bibleVocabReview";

const DELETED_KEY = "bibleVocabDeletedWords";

/* =====================================================
   STATE
   ===================================================== */

let currentUser = null;

let progressCache = {};

let reviewCache = [];

let deletedCache = [];

let pendingWrite = Promise.resolve();

/* =====================================================
   WAIT FOR AUTHENTICATION
   ===================================================== */

function waitForAuthentication() {
  return new Promise((resolve) => {
    let unsubscribe = () => {};

    unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();

      resolve(user);
    });
  });
}

/* =====================================================
   COPY DATA SAFELY
   ===================================================== */

function copyData(data) {
  return JSON.parse(JSON.stringify(data));
}

/* =====================================================
   READ LOCAL PROGRESS
   ===================================================== */

function getLocalProgress() {
  try {
    const saved = localStorage.getItem(PROGRESS_KEY);

    if (!saved) {
      return {};
    }

    const parsed = JSON.parse(saved);

    return parsed && typeof parsed === "object" ? parsed : {};
  } catch (error) {
    console.error("Could not read Bible vocabulary progress:", error);

    return {};
  }
}

/* =====================================================
   READ LOCAL REVIEW WORDS
   ===================================================== */

function getLocalReviewWords() {
  try {
    const saved = localStorage.getItem(REVIEW_KEY);

    if (!saved) {
      return [];
    }

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Could not read Bible vocabulary review list:", error);

    return [];
  }
}

/* =====================================================
   READ LOCALLY DELETED WORDS
   ===================================================== */

function getLocalDeletedWords() {
  try {
    const saved = localStorage.getItem(DELETED_KEY);

    if (!saved) {
      return [];
    }

    const parsed = JSON.parse(saved);

    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch (error) {
    console.error("Could not read deleted Bible vocabulary words:", error);

    return [];
  }
}

/* =====================================================
   FIRESTORE DOCUMENT REFERENCE
   ===================================================== */

function getCloudReference() {
  return doc(db, "users", currentUser.uid, "progress", "bible_vocab");
}

/* =====================================================
   MERGE SRS PROGRESS
   ===================================================== */

function mergeProgress(localProgress, cloudProgress) {
  const merged = {};

  const wordIds = new Set([...Object.keys(localProgress), ...Object.keys(cloudProgress)]);

  wordIds.forEach((wordId) => {
    const local = localProgress[wordId];

    const cloud = cloudProgress[wordId];

    if (!local) {
      merged[wordId] = cloud;

      return;
    }

    if (!cloud) {
      merged[wordId] = local;

      return;
    }

    const localDate = Number(local.lastReviewed) || 0;

    const cloudDate = Number(cloud.lastReviewed) || 0;

    merged[wordId] = localDate > cloudDate ? local : cloud;
  });

  return merged;
}

/* =====================================================
   MERGE REVIEW AND DELETED WORD LISTS
   ===================================================== */

function mergeReviewWords(localIds, cloudIds, deletedIds) {
  const deleted = new Set(deletedIds.map(String));

  return Array.from(new Set([...localIds.map(String), ...cloudIds.map(String)])).filter((id) => !deleted.has(id));
}

/* =====================================================
   SAVE LOCALLY
   ===================================================== */

function saveLocalData() {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progressCache));
  localStorage.setItem(REVIEW_KEY, JSON.stringify(reviewCache));
  localStorage.setItem(DELETED_KEY, JSON.stringify(deletedCache));
}

/* =====================================================
   WRITE TO FIRESTORE
   ===================================================== */

function writeCloudData() {
  if (!currentUser) {
    return Promise.resolve();
  }

  /*
   * Capture the current data before
   * placing the write in the queue.
   */

  const dataToSave = {
    words: copyData(progressCache),
    reviewIds: [...reviewCache],
    deletedIds: [...deletedCache],
    updatedAt: Date.now(),
  };

  /*
   * Queue writes so that an older
   * save cannot overwrite a newer one.
   */

  const next = pendingWrite
    .catch(() => {})
    .then(() => {
      return setDoc(getCloudReference(), dataToSave);
    });

  pendingWrite = next;

  next.catch((error) => {
    console.error("Could not synchronise Bible vocabulary:", error);
  });

  return next;
}

/* =====================================================
   SAVE ALL DATA
   ===================================================== */

function saveAllData() {
  saveLocalData();

  return writeCloudData();
}

/* =====================================================
   INITIALISE AND LOAD PROGRESS
   ===================================================== */

export async function initialiseBibleVocabProgress() {
  /*
   * Wait until Firebase knows whether
   * a user is signed in.
   */

  currentUser = await waitForAuthentication();

  /*
   * Read local browser data.
   */

  const localProgress = getLocalProgress();
  const localReview = getLocalReviewWords();
  const localDeleted = getLocalDeletedWords();

  /*
   * Anonymous users use local storage only.
   */

  if (!currentUser) {
    progressCache = copyData(localProgress);
    reviewCache = [...localReview];
    deletedCache = [...localDeleted];
    console.log("Bible vocabulary loaded locally. No account signed in.");
    return;
  }

  /*
   * Read the single Firestore document.
   */

  const snapshot = await getDoc(getCloudReference());

  let cloudProgress = {};
  let cloudReview = [];
  let cloudDeleted = [];

  if (snapshot.exists()) {
    const data = snapshot.data();
    cloudProgress = data.words || {};
    cloudReview = data.reviewIds || [];
    cloudDeleted = (data.deletedIds || []).map(String);
  }

  /*
   * Merge local and cloud SRS records.
   */

  progressCache = mergeProgress(localProgress, cloudProgress);
  deletedCache = Array.from(new Set([...localDeleted, ...cloudDeleted]));
  deletedCache.forEach((id) => {
    delete progressCache[id];
  });
  reviewCache = mergeReviewWords(localReview, cloudReview, deletedCache);

  saveLocalData();

  /*
   * Synchronise the merged result.
   *
   * This also creates the document
   * if it does not already exist.
   */

  if (
    !snapshot.exists() ||
    JSON.stringify(progressCache) !== JSON.stringify(cloudProgress) ||
    JSON.stringify(reviewCache) !== JSON.stringify(cloudReview) ||
    JSON.stringify(deletedCache) !== JSON.stringify(cloudDeleted)
  ) {
    await writeCloudData();
  }

  console.log("Bible vocabulary loaded and synchronised.");
}

/* =====================================================
   GET PROGRESS
   ===================================================== */

export function getBibleVocabProgress() {
  return progressCache;
}

/* =====================================================
   SAVE PROGRESS
   ===================================================== */

export function saveBibleVocabProgress(progress) {
  progressCache = copyData(progress || {});

  return saveAllData();
}

/* =====================================================
   GET REVIEW WORDS
   ===================================================== */

export function getBibleVocabReviewWords() {
  return reviewCache;
}

/* =====================================================
   SAVE REVIEW WORDS
   ===================================================== */

export function saveBibleVocabReviewWords(ids) {
  reviewCache = Array.from(new Set((ids || []).map(String)));

  /*
   * Explicitly adding a word again
   * cancels its previous deletion.
   */

  const activeIds = new Set(reviewCache);

  deletedCache = deletedCache.filter((id) => !activeIds.has(id));

  return saveAllData();
}

/* =====================================================
   RESET SRS PROGRESS
   ===================================================== */

export async function clearBibleVocabProgress() {
  /*
   * Wait for any outstanding writes.
   */

  await pendingWrite.catch(() => {});

  /*
   * Clear SRS records only.
   *
   * Keep the review list unchanged.
   */

  progressCache = {};

  localStorage.removeItem(PROGRESS_KEY);

  /*
   * Save the empty progress to Firestore.
   *
   * The review list remains intact.
   */

  await writeCloudData();

  console.log("Bible vocabulary progress reset.");
}

/* =====================================================
   DELETE A WORD
   ===================================================== */

export async function deleteBibleVocabWord(wordId) {
  const id = String(wordId);

  /*
   * Record the deletion permanently
   * so another device cannot restore it.
   */

  if (!deletedCache.includes(id)) {
    deletedCache.push(id);
  }

  /*
   * Remove the word from the review list.
   */

  reviewCache = reviewCache.filter((item) => String(item) !== id);

  /*
   * Remove its SRS progress.
   */

  delete progressCache[id];

  /*
   * Save all changes locally and
   * synchronise them with Firestore.
   */

  await saveAllData();

  console.log("Bible vocabulary word deleted:", id);
}
