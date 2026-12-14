
import { auth, db } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { doc, getDoc, setDoc } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

/* =====================================================
   STORAGE KEYS
   ===================================================== */

const PROGRESS_KEY = "storyVocabProgress";

const REVIEW_KEY = "storyVocabReview";

const DELETED_KEY = "storyVocabDeletedWords";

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
        console.error("Could not read Story vocabulary progress:", error);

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
        console.error("Could not read Story vocabulary review list:", error);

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
        console.error("Could not read deleted Story vocabulary words:", error);

        return [];
    }
}

/* =====================================================
   FIRESTORE DOCUMENT REFERENCE
   ===================================================== */

function getCloudReference() {
    return doc(db, "users", currentUser.uid, "progress", "story_vocab");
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

    const dataToSave = {
        words: copyData(progressCache),
        reviewIds: [...reviewCache],
        deletedIds: [...deletedCache],
        updatedAt: Date.now(),
    };

    const next = pendingWrite
        .catch(() => {})
        .then(() => {
            return setDoc(getCloudReference(), dataToSave);
        });

    pendingWrite = next;

    next.catch((error) => {
        console.error("Could not synchronise Story vocabulary:", error);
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

export async function initialiseStoryVocabProgress() {
    currentUser = await waitForAuthentication();

    const localProgress = getLocalProgress();
    const localReview = getLocalReviewWords();
    const localDeleted = getLocalDeletedWords();

    if (!currentUser) {
        progressCache = copyData(localProgress);
        reviewCache = [...localReview];
        deletedCache = [...localDeleted];

        console.log("Story vocabulary loaded locally. No account signed in.");

        return;
    }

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

    progressCache = mergeProgress(localProgress, cloudProgress);

    deletedCache = Array.from(new Set([...localDeleted, ...cloudDeleted]));

    deletedCache.forEach((id) => {
        delete progressCache[id];
    });

    reviewCache = mergeReviewWords(localReview, cloudReview, deletedCache);

    saveLocalData();

    if (
        !snapshot.exists() ||
        JSON.stringify(progressCache) !== JSON.stringify(cloudProgress) ||
        JSON.stringify(reviewCache) !== JSON.stringify(cloudReview) ||
        JSON.stringify(deletedCache) !== JSON.stringify(cloudDeleted)
    ) {
        await writeCloudData();
    }

    console.log("Story vocabulary loaded and synchronised.");
}

/* =====================================================
   GET PROGRESS
   ===================================================== */

export function getStoryVocabProgress() {
    return progressCache;
}

/* =====================================================
   SAVE PROGRESS
   ===================================================== */

export function saveStoryVocabProgress(progress) {
    progressCache = copyData(progress || {});

    return saveAllData();
}

/* =====================================================
   GET REVIEW WORDS
   ===================================================== */

export function getStoryVocabReviewWords() {
    return reviewCache;
}

/* =====================================================
   SAVE REVIEW WORDS
   ===================================================== */

export function saveStoryVocabReviewWords(ids) {
    reviewCache = Array.from(new Set((ids || []).map(String)));

    const activeIds = new Set(reviewCache);

    deletedCache = deletedCache.filter((id) => !activeIds.has(id));

    return saveAllData();
}

/* =====================================================
   RESET SRS PROGRESS
   ===================================================== */

export async function clearStoryVocabProgress() {
    await pendingWrite.catch(() => {});

    progressCache = {};

    localStorage.removeItem(PROGRESS_KEY);

    await writeCloudData();

    console.log("Story vocabulary progress reset.");
}

/* =====================================================
   DELETE A WORD
   ===================================================== */

export async function deleteStoryVocabWord(wordId) {
    const id = String(wordId);

    if (!deletedCache.includes(id)) {
        deletedCache.push(id);
    }

    reviewCache = reviewCache.filter((item) => String(item) !== id);

    delete progressCache[id];

    await saveAllData();

    console.log("Story vocabulary word deleted:", id);
}
