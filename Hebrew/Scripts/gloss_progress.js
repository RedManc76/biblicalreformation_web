import { auth, db } from "./firebase.js";

import { onAuthStateChanged } from
    "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
    collection,
    getDocs,
    doc,
    setDoc,
    writeBatch
} from
    "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


const PROGRESS_KEY = "glossY1s2Progress";

let currentUser = null;

let progressCache = {};

const pendingWrites = new Map();


/* =====================================================
   WAIT FOR AUTHENTICATION
   ===================================================== */

function waitForAuthentication() {

    return new Promise(resolve => {

        const unsubscribe =
            onAuthStateChanged(auth, user => {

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
   WRITE PROGRESS TO FIRESTORE
   ===================================================== */

function writeCloudRecord(wordId, stats) {

    const previous =
        pendingWrites.get(String(wordId)) ||
        Promise.resolve();

    const next =
        previous
            .catch(() => {})
            .then(() => {

                const reference = doc(
                    db,
                    "users",
                    currentUser.uid,
                    "progress",
                    String(wordId)
                );

                return setDoc(
                    reference,
                    stats
                );

            });

    pendingWrites.set(
        String(wordId),
        next
    );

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
     * Require the user to sign in.
     */

    if (!currentUser) {

        window.location.href =
            "auth.html";

        throw new Error(
            "Authentication required."
        );

    }


    /*
     * Read existing local progress.
     */

    const localProgress =
        getLocalProgress();


    /*
     * Read progress from Firestore.
     */

    const progressCollection =
        collection(
            db,
            "users",
            currentUser.uid,
            "progress"
        );


    const snapshot =
        await getDocs(
            progressCollection
        );


    const cloudProgress = {};


    snapshot.forEach(document => {

        cloudProgress[document.id] =
            document.data();

    });


    /*
     * Merge local and cloud progress.
     *
     * When both contain a word, retain
     * whichever record was reviewed most
     * recently.
     *
     * Local-only records are preserved.
     * Cloud-only records are preserved.
     */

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

            mergedProgress[wordId] =
                cloud;

            return;

        }


        if (!cloud) {

            mergedProgress[wordId] =
                local;

            return;

        }


        const localDate =
            Number(local.lastReviewed) || 0;

        const cloudDate =
            Number(cloud.lastReviewed) || 0;


        mergedProgress[wordId] =
            localDate > cloudDate
                ? local
                : cloud;

    });


    /*
     * Save the merged progress locally.
     */

    localStorage.setItem(
        PROGRESS_KEY,
        JSON.stringify(mergedProgress)
    );


    progressCache =
        copyProgress(mergedProgress);


    /*
     * Synchronise any local records
     * that are missing or older in
     * Firestore.
     */

    const writes = [];


    Object.entries(mergedProgress).forEach(
        ([wordId, stats]) => {

            const cloud =
                cloudProgress[wordId];


            if (
                !cloud ||
                JSON.stringify(cloud) !==
                JSON.stringify(stats)
            ) {

                writes.push(
                    writeCloudRecord(
                        wordId,
                        stats
                    )
                );

            }

        }
    );


    await Promise.all(writes);


    console.log(
        "Hebrew progress loaded and synchronised."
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
     * Find records which have changed.
     */

    const writes = [];


    Object.entries(progress).forEach(
        ([wordId, stats]) => {

            const previous =
                progressCache[wordId];


            if (
                JSON.stringify(previous) !==
                JSON.stringify(stats)
            ) {

                writes.push(
                    writeCloudRecord(
                        wordId,
                        stats
                    )
                );

            }

        }
    );


    progressCache =
        copyProgress(progress);


    return Promise.all(writes);

}


/* =====================================================
   RESET PROGRESS
   ===================================================== */

export async function clearProgress() {

    /*
     * Wait for any outstanding saves
     * before deleting the cloud records.
     */

    await Promise.all(
        [...pendingWrites.values()].map(
            promise => promise.catch(() => {})
        )
    );


    /*
     * Clear local progress.
     */

    localStorage.removeItem(
        PROGRESS_KEY
    );


    progressCache = {};


    /*
     * Delete cloud progress.
     */

    const progressCollection =
        collection(
            db,
            "users",
            currentUser.uid,
            "progress"
        );


    const snapshot =
        await getDocs(
            progressCollection
        );


    const documents =
        snapshot.docs;


    /*
     * Firestore batches have a write limit.
     * Delete in groups of 450.
     */

    for (
        let i = 0;
        i < documents.length;
        i += 450
    ) {

        const batch =
            writeBatch(db);


        documents
            .slice(i, i + 450)
            .forEach(document => {

                batch.delete(
                    document.ref
                );

            });


        await batch.commit();

    }


    console.log(
        "Hebrew progress reset locally and in the cloud."
    );

}