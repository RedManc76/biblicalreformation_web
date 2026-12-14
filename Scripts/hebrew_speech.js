/* =====================================================
   BIBLE HEBREW AUDIO ENGINE (LOCAL FILE COMPATIBLE)
   ===================================================== */

function speakHebrew(text) {

    return new Promise(resolve => {

        if (!text) {
            resolve();
            return;
        }

        if (!("speechSynthesis" in window)) {
            console.error(
                "Speech synthesis not supported."
            );
            resolve();
            return;
        }

        // Build the utterance
        const utterance =
            new SpeechSynthesisUtterance(text);

        // Get installed voices
        const voices =
            window.speechSynthesis.getVoices();

        // Find Hebrew voice
        const hebrewVoice =
            voices.find(
                voice =>
                    voice.lang === "he-IL" ||
                    voice.lang.startsWith("he")
            );

        if (hebrewVoice) {

            utterance.voice =
                hebrewVoice;

        } else {

            utterance.lang =
                "he-IL";

            console.warn(
                "No native Hebrew voice object found in browser. " +
                "Falling back to lang tag."
            );

        }

        // Resolve when this word has finished
        utterance.onend =
            function () {

                resolve();

            };

        // Also continue if an error occurs
        utterance.onerror =
            function () {

                resolve();

            };

        // Play
        window.speechSynthesis.speak(
            utterance
        );

    });

}


/* =====================================================
   CHROME FIX
   ===================================================== */

if ("speechSynthesis" in window) {

    window.speechSynthesis.getVoices();

    if (
        window.speechSynthesis.onvoiceschanged !==
        undefined
    ) {

        window.speechSynthesis.onvoiceschanged =
            function () {

                window.speechSynthesis.getVoices();

            };

    }

}