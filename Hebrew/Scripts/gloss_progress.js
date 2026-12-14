
import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
    collection,
    getDoc,
    getDocs,
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


/* =====================================================
   DATASET AND STORAGE
   ===================================================== */

const params = new URLSearchParams(window.location.search);

const requestedSet = params.get("set");

const DATASET =
    requestedSet === "y1_s1" || requestedSet === "y1_s2"
        ? requestedSet
        : "y1_s2";


const PROGRESS_KEY =
    DATASET === "y1_s1"
        ? "glossY1s1Progress"
        : "glossY1s2Progress";


let currentUser = null;

let progressCache = {};

let pendingWrite = Promise.resolve();


/* =====================================================
   WAIT FOR AUTHENTICATION
   ===================================================== */

function waitForAuthentication() {

    return new Promise(resolve => {

        let unsubscribe = () => {};

        unsubscribe = onAuthStateChanged(auth, user => {

            unsubscribe();

            resolve(user);

        });

    });

}


/* =====================================================
   COPY PROGRESS SAFELY
   ===================================================== */

function copyProgress(progress) {

    return JSON.parse(
        JSON.stringify(progress || {})
    );

}


/* =====================================================
   READ LOCAL PROGRESS
   ===================================================== */

function getLocalProgress() {

    const saved =
        localStorage.getItem(PROGRESS_KEY);

    if (!saved) {
        return {};
    }

    try {

        return JSON.parse(saved);

    }
    catch (error) {

        console.error(
            "Could not read local Hebrew progress:",
            error
        );

        return {};

    }

}


/* =====================================================
   FIRESTORE DOCUMENT REFERENCE
   ===================================================== */

function getCloudReference() {

    return doc(
        db,
        "users",
        currentUser.uid,
        "progress",
        DATASET
    );

}


/* =====================================================
   MIGRATE OLD FIRESTORE RECORDS
   ===================================================== */

async function loadCloudProgress() {

    const reference =
        getCloudReference();


    /*
     * First try the new single-document
     * storage structure.
     */

    const snapshot =
        await getDoc(reference);


    if (snapshot.exists()) {

        const data = snapshot.data();

        return data.words || {};

    }


    /*
     * No new document exists.
     *
     * Look for the old individual
     * word documents and migrate
     * this vocabulary set.
     */

    console.log(
        "Checking for existing Hebrew progress to migrate."
    );


    const oldCollection =
        collection(
            db,
            "users",
            currentUser.uid,
            "progress"
        );


    const oldSnapshot =
        await getDocs(oldCollection);


    const migratedProgress = {};


    oldSnapshot.forEach(document => {

        const wordId = document.id;

        if (
            wordId.startsWith(DATASET + "_")
        ) {

            migratedProgress[wordId] =
                document.data();

        }

    });


    /*
     * Create the new document.
     *
     * Even if there is no old progress,
     * create an empty document so that
     * migration is not repeated.
     */

    await setDoc(reference, {

        words: migratedProgress,

        updatedAt: Date.now(),

        migratedFromLegacy: true

    });


    console.log(
        "Hebrew progress migration completed:",
        DATASET
    );


    return migratedProgress;

}


/* =====================================================
   MERGE LOCAL AND CLOUD PROGRESS
   ===================================================== */

function mergeProgress(localProgress, cloudProgress) {

    const mergedProgress = {};


    const wordIds = new Set([

        ...Object.keys(localProgress),

        ...Object.keys(cloudProgress)

    ]);


    wordIds.forEach(wordId => {

        const local =
            localProgress[wordId];

        const cloud =
            cloudProgress[wordId];


        if (!local) {

            mergedProgress[wordId] = cloud;

            return;

        }


        if (!cloud) {

            mergedProgress[wordId] = local;

            return;

        }


        const localDate =
            Number(local.lastReviewed) || 0;

        const cloudDate =
            Number(cloud.lastReviewed) || 0;


        /*
         * Keep the most recently reviewed
         * version of each word.
         */

        mergedProgress[wordId] =
            localDate > cloudDate
                ? local
                : cloud;

    });


    return mergedProgress;

}


/* =====================================================
   WRITE ALL PROGRESS TO ONE CLOUD DOCUMENT
   ===================================================== */

function writeCloudProgress(progress) {

    if (!currentUser) {

        return Promise.resolve();

    }


    /*
     * Queue writes so that an older
     * save cannot overwrite a newer one.
     */

    const previous = pendingWrite;


    const next = previous
        .catch(() => {})
        .then(() => {

            return setDoc(
                getCloudReference(),
                {
                    words: copyProgress(progress),
                    updatedAt: Date.now()
                }
            );

        });


    pendingWrite = next;


    next.catch(error => {

        console.error(
            "Could not synchronise Hebrew progress:",
            error
        );

    });


    return next;

}


/* =====================================================
   INITIALISE AND LOAD PROGRESS
   ===================================================== */

export async function initialiseProgress() {

    currentUser =
        await waitForAuthentication();


    /*
     * Read existing browser progress.
     */

    const localProgress =
        getLocalProgress();


    /*
     * Without an account, local progress
     * is all we need.
     */

    if (!currentUser) {

        progressCache =
            copyProgress(localProgress);

        console.log(
            "Hebrew progress loaded locally. No account signed in."
        );

        return;

    }


    /*
     * Load cloud progress.
     */

    const cloudProgress =
        await loadCloudProgress();


    /*
     * Merge local and cloud records.
     */

    const mergedProgress =
        mergeProgress(
            localProgress,
            cloudProgress
        );


    /*
     * Save merged progress locally.
     */

    localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify(mergedProgress)
    );


    progressCache =
        copyProgress(mergedProgress);


    /*
     * Synchronise the merged result
     * if it differs from the cloud.
     */

    if (
        JSON.stringify(mergedProgress) !==
        JSON.stringify(cloudProgress)
    ) {

        await writeCloudProgress(
            mergedProgress
        );

    }


    console.log(
        "Hebrew progress loaded and synchronised:",
        DATASET
    );

}


/* =====================================================
   GET PROGRESS
   ===================================================== */

export function getProgress() {

    return progressCache;

}


/* =====================================================
   SAVE PROGRESS
   ===================================================== */

export function saveProgress(progress) {

    /*
     * Save locally immediately.
     */

    localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify(progress)
    );


    /*
     * Check whether anything changed.
     */

    const changed =
        JSON.stringify(progressCache) !==
        JSON.stringify(progress);


    progressCache =
        copyProgress(progress);


    /*
     * Anonymous users only use local storage.
     */

    if (!currentUser || !changed) {

        return Promise.resolve();

    }


    /*
     * Signed-in users synchronise
     * the entire dataset in one write.
     */

    return writeCloudProgress(progress);

}


/* =====================================================
   RESET PROGRESS
   ===================================================== */

export async function clearProgress() {

    /*
     * Wait for outstanding saves.
     */

    await pendingWrite.catch(() => {});


    /*
     * Clear local progress.
     */

    localStorage.removeItem(
        PROGRESS_KEY
    );


    progressCache = {};


    /*
     * Anonymous users have nothing
     * to delete from Firestore.
     */

    if (!currentUser) {

        console.log(
            "Hebrew progress reset locally:",
            DATASET
        );

        return;

    }


    /*
     * Keep an empty cloud document.
     *
     * This prevents old records from
     * being migrated back after a reset.
     */

    await setDoc(
        getCloudReference(),
        {
            words: {},
            updatedAt: Date.now()
        }
    );


    console.log(
        "Hebrew progress reset locally and in the cloud:",
        DATASET
    );

}
