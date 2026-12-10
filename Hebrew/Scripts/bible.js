
/* =====================================================
   HEBREW STORIES
   ===================================================== */

/* =====================================================
   CHECK FOR STORY SELECTION PAGE
   ===================================================== */

const storiesElement =
    document.getElementById(
        "stories"
    );


/* =====================================================
   CREATE STORY CARDS
   ===================================================== */

if (storiesElement) {

    Object.entries(STORY_INFO).forEach(
        ([storyName, storyInfo], index) => {

            const card =
                document.createElement(
                    "a"
                );

            card.className =
                "story-card";

            card.href =
                `bible.html?story=${storyName}`;


            /* =================================================
               STORY TITLE
               ================================================= */

            const title =
                document.createElement(
                    "div"
                );

            title.className =
                "story-title";

            title.textContent =
                storyInfo.title;

            card.appendChild(
                title
            );


            /* =================================================
               UNIT SUBTITLE
               ================================================= */

            const unitNumber =
                index + 3;

            const subtitle =
                document.createElement(
                    "div"
                );

            subtitle.className =
                "story-subtitle";

            subtitle.textContent =
                `Unit ${unitNumber}`;

            card.appendChild(
                subtitle
            );


            /* =================================================
               ADD CARD
               ================================================= */

            storiesElement.appendChild(
                card
            );

        }
    );

}


/* =====================================================
   GET STORY FROM URL
   ===================================================== */

const params =
    new URLSearchParams(
        window.location.search
    );

const storyName =
    params.get("story");


/* =====================================================
   STOP HERE IF THIS IS THE SELECTION PAGE
   ===================================================== */

if (storiesElement) {

    // bible_select.html is finished.

}


/* =====================================================
   STORY DISPLAY
   ===================================================== */

else {


    /* =================================================
       CHECK STORY
       ================================================= */

    if (
        !storyName ||
        !STORY_INFO[storyName]
    ) {

        document.body.innerHTML = `

            <div class="wrap">

                <h1>Story Not Found</h1>

                <p>
                    The requested Hebrew story
                    could not be found.
                </p>

                <p>
                    <a href="bible_select.html">
                        Back to Stories
                    </a>
                </p>

            </div>

        `;

        throw new Error(
            "Unknown Hebrew story: " +
            storyName
        );

    }


    /* =================================================
       GET SELECTED STORY
       ================================================= */

    const storyInfo =
        STORY_INFO[storyName];

    const storyData =
        storyInfo.data;


    /* =================================================
       SET PAGE TITLE
       ================================================= */

    document.title =
        storyInfo.title;


    /* =================================================
       SET STORY HEADING
       ================================================= */

    const storyTitle =
        document.getElementById(
            "story-title"
        );

    if (storyTitle) {

        storyTitle.textContent =
            storyInfo.title;

    }


    /* =================================================
       INITIALISE STORY
       ================================================= */

    function initialiseStory() {


        /* =================================================
           STORAGE
           ================================================= */

        const REVIEW_STORAGE_KEY =
            "bibleVocabReview";


        /* =================================================
           ELEMENTS
           ================================================= */

        const storyElement =
            document.getElementById(
                "story"
            );

        const resetButton =
            document.getElementById(
                "reset"
            );

        const storySpeakButton =
            document.getElementById(
                "story-speak"
            );

        const vocabButton =
            document.getElementById(
                "vocab-test"
            );

        const reviewCount =
            document.getElementById(
                "review-count"
            );


        /* =================================================
           REVIEW WORDS
           ================================================= */

        function getReviewWords() {

            try {

                const saved =
                    localStorage.getItem(
                        REVIEW_STORAGE_KEY
                    );

                if (!saved) {

                    return [];

                }

                const parsed =
                    JSON.parse(
                        saved
                    );

                return Array.isArray(parsed)
                    ? parsed
                    : [];

            }

            catch (error) {

                console.error(
                    "Could not read story vocabulary:",
                    error
                );

                return [];

            }

        }


        function saveReviewWords(
            ids
        ) {

            localStorage.setItem(
                REVIEW_STORAGE_KEY,
                JSON.stringify(ids)
            );

        }




        /* =================================================
           ADD WORD TO REVIEW
           ================================================= */

        function addToReview(
            item
        ) {

            const ids =
                getReviewWords();

            const exists =
                ids.some(
                    id =>
                        String(id) ===
                        String(item.id)
                );

            if (!exists) {

                ids.push(
                    item.id
                );

                saveReviewWords(
                    ids
                );

            }


        }


        /* ================================================= 
           CREATE STORY 
           ================================================= */ 
 
        function createStory() { 
 
            storyElement.innerHTML = 
                ""; 
 
 
            const reviewIds = 
                getReviewWords(); 
 
 
            storyData.forEach( 
                item => { 
 
                    const slot = 
                        document.createElement( 
                            "div" 
                        ); 
 
 
                    slot.className = 
                        "story-slot"; 
 
 
                    /* ================================================= 
                       ALREADY IN VOCABULARY REVIEW 
                       ================================================= */ 
 
                    const alreadyInReview = 
                        reviewIds.some( 
                            id => 
                                String(id) === 
                                String(item.id) 
                        ); 
 
 
                    if (alreadyInReview) { 
 
                        slot.classList.add( 
                            "review" 
                        ); 
 
                    } 
 
 
                    /* Speaker */ 
 
                    const speaker = 
                        document.createElement( 
                            "button" 
                        ); 
 
                    speaker.className = 
                        "story-speaker"; 
 
                    speaker.textContent = 
                        "🔊"; 
 
                    speaker.title = 
                        "Hear Hebrew"; 
 
                    speaker.onclick = 
                        function (event) { 
 
                            event.stopPropagation(); 
 
                            speakHebrew( 
                                item.heb 
                            ); 
 
                        }; 
 
                    slot.appendChild( 
                        speaker 
                    ); 
 
 
                    /* Hebrew */ 
 
                    const hebrew = 
                        document.createElement( 
                            "div" 
                        ); 
 
                    hebrew.className = 
                        "story-hebrew"; 
 
                    hebrew.textContent = 
                        item.heb; 
 
 
                    /* English */ 
 
                    const answer = 
                        document.createElement( 
                            "div" 
                        ); 
 
                    answer.className = 
                        "flashcard-answer"; 
 
                    answer.textContent = 
                        item.english; 
 
                    answer.style.display = 
                        "none"; 
 
 
                    slot.appendChild( 
                        hebrew 
                    ); 
 
                    slot.appendChild( 
                        answer 
                    ); 
 
 
                    /* ================================================= 
                       CLICK CARD 
                       ================================================= */ 
 
                    slot.onclick = 
                        function () { 
 
 
                            /* ================================================= 
                               REVEAL 
                               ================================================= */ 
 
                            if ( 
                                answer.style.display === 
                                "none" 
                            ) { 
 
                                answer.style.display = 
                                    "block"; 
 
                                slot.classList.add( 
                                    "revealed" 
                                ); 
 
 
                                /* 
                                   Already-picked words behave as though 
                                   the red X has already been pressed. 
                                */ 
 
                                if ( 
                                    slot.classList.contains( 
                                        "review" 
                                    ) 
                                ) { 
 
                                    return; 
 
                                } 
 
 
                                /* ================================================= 
                                   RED X 
                                   ================================================= */ 
 
                                const cross = 
                                    document.createElement( 
                                        "button" 
                                    ); 
 
                                cross.className = 
                                    "review-cross"; 
 
                                cross.textContent = 
                                    "×"; 
 
                                cross.title = 
                                    "Mark for vocabulary review"; 
 
 
                                cross.onclick = 
                                    function ( 
                                        event 
                                    ) { 
 
                                        event.stopPropagation(); 
 
 
                                        addToReview( 
                                            item 
                                        ); 
 
 
                                        cross.remove(); 
 
 
                                        slot.classList.remove( 
                                            "revealed" 
                                        ); 
 
                                        slot.classList.add( 
                                            "review" 
                                        ); 
 
                                    }; 
 
 
                                slot.appendChild( 
                                    cross 
                                ); 
 
                            } 
 
 
                            /* ================================================= 
                               HIDE ANSWER 
                               ================================================= */ 
 
                            else { 
 
                                answer.style.display = 
                                    "none"; 
 
                                slot.classList.remove( 
                                    "revealed" 
                                ); 
 
 
                                const cross = 
                                    slot.querySelector( 
                                        ".review-cross" 
                                    ); 
 
 
                                if (cross) { 
 
                                    cross.remove(); 
 
                                } 
 
                            } 
 
                        }; 
 
 
                    storyElement.appendChild( 
                        slot 
                    ); 
 
                } 
            ); 
 
 
        }

        /* =================================================
           WHOLE STORY AUDIO
           ================================================= */

        let storySpeaking = false;

        storySpeakButton.onclick = function () {

            /* =========================================
               STOP CURRENT PLAYBACK
               ========================================= */

            if (storySpeaking) {

                storySpeaking = false;

                storySpeakButton.textContent = "🔊";

                window.speechSynthesis.cancel();

                return;

            }


            /* =========================================
               START FROM BEGINNING
               ========================================= */

            storySpeaking = true;

            storySpeakButton.textContent = "⏹";


            // Combine the whole story into one utterance
            const storyText = storyData
                .map(item => item.heb)
                .join(" - ");


            const utterance =
                new SpeechSynthesisUtterance(storyText);


            utterance.rate = 0.85;


            /* =========================================
               HEBREW VOICE
               ========================================= */

            const voices =
                window.speechSynthesis.getVoices();

            const hebrewVoice =
                voices.find(
                    voice =>
                        voice.lang === "he-IL" ||
                        voice.lang.startsWith("he")
                );


            if (hebrewVoice) {

                utterance.voice = hebrewVoice;

            } else {

                utterance.lang = "he-IL";

            }


            /* =========================================
               FINISHED
               ========================================= */

            utterance.onend = function () {

                storySpeaking = false;

                storySpeakButton.textContent = "🔊";

            };


            /* =========================================
               ERROR / CANCEL
               ========================================= */

            utterance.onerror = function () {

                storySpeaking = false;

                storySpeakButton.textContent = "🔊";

            };


            /* =========================================
               PLAY
               ========================================= */

            window.speechSynthesis.cancel();

            window.speechSynthesis.speak(utterance);

        };

        /* =================================================
           NEW TEST
           ================================================= */

        resetButton.onclick =
            function () {

                createStory();

            };


        /* =================================================
           VOCABULARY REVIEW
           ================================================= */

        vocabButton.onclick =
            function () {

                const reviewWords =
                    getReviewWords();


                if (
                    reviewWords.length === 0
                ) {

                    alert(
                        "There are no vocabulary words marked for review."
                    );

                    return;

                }


                window.location.href =
                    "story_vocab_select.html";

            };


        /* =================================================
           START
           ================================================= */

        createStory();

    }


    /* =================================================
       START STORY
       ================================================= */

    initialiseStory();

}

