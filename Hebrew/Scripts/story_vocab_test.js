/* ===================================================== 
   BIBLE VOCABULARY TEST 
   ===================================================== */ 
 
 
/* ===================================================== 
   VARIABLES 
   ===================================================== */ 
 
let selectedWords = []; 
 
let currentIndex = 0; 
 
let roundNumber = 1; 
 
let roundIncorrectWords = []; 
 
let hintsShown = false; 
 
let currentWord = null; 
 
let answerChecked = false; 
 
let previousProgress = null; 
 
let answerAnimations = []; 
 
let answerAnimationTimeouts = []; 
 
 
const audioIconEl = 
    document.getElementById( 
        "audio-icon" 
    ); 
 
 
/* ===================================================== 
   NORMALISE ANSWERS 
   ===================================================== */ 
 
const norm = s => 
    s 
        .trim() 
        .toLowerCase() 
        .replace( 
            /[.,;:!?]+$/g, 
            "" 
        ) 
        .replace( 
            /\s+/g, 
            " " 
        ); 
 
 
/* ===================================================== 
   SPACED REPETITION SETTINGS 
   ===================================================== */ 
 
const REVIEW_INTERVALS_HOURS = [ 
    20, 
    40, 
    80, 
    120, 
    160, 
    200, 
    250, 
    300 
]; 
 
 
/* ===================================================== 
   GET ALL STORY VOCABULARY WORDS 
   ===================================================== */ 
 
/* 
 * The story data is divided between story_3_data, 
 * story_4_data, etc. 
 * 
 * Only include arrays which actually exist. 
 */ 
 
const storyDataArrays = []; 
 
for ( 
    let storyNumber = 3; 
    storyNumber <= 40; 
    storyNumber++ 
) { 
 
    const variableName = 
        "story_" + 
        storyNumber + 
        "_data"; 
 
    /* 
     * Because the data files declare their arrays as 
     * global lexical variables, typeof is safe here. 
     */ 
 
    try { 
 
        const data = 
            eval(variableName); 
 
        if ( 
            Array.isArray(data) 
        ) { 
 
            storyDataArrays.push( 
                data 
            ); 
 
        } 
 
    } 
    catch (error) { 
 
        /* 
         * Ignore stories whose data file does not 
         * define the expected variable. 
         */ 
 
    } 
 
} 
 
 
const words = 
    storyDataArrays.flat(); 
 
 
/* ===================================================== 
   RESET CHECK BUTTONS 
   ===================================================== */ 
 
function resetCheckButtons() { 
 
    document.getElementById( 
        "check" 
    ).style.display = 
        "inline-block"; 
 
 
    document.getElementById( 
        "markCorrect" 
    ).style.display = 
        "none"; 
 
} 
 
 
/* ===================================================== 
   GET PROGRESS 
   ===================================================== */ 
 
function getProgress() { 
 
    const saved = 
        localStorage.getItem( 
            "storyVocabProgress" 
        ); 
 
 
    if (!saved) { 
 
        return {}; 
 
    } 
 
 
    try { 
 
        return JSON.parse( 
            saved 
        ); 
 
    } 
    catch (error) { 
 
        console.error( 
            "Could not read Bible vocabulary progress:", 
            error 
        ); 
 
        return {}; 
 
    } 
 
} 
 
 
/* ===================================================== 
   SAVE PROGRESS 
   ===================================================== */ 
 
function saveProgress(progress) { 
 
    localStorage.setItem( 
        "storyVocabProgress", 
        JSON.stringify( 
            progress 
        ) 
    ); 
 
} 
 
 
/* ===================================================== 
   CREATE / NORMALISE PROGRESS RECORD 
   ===================================================== */ 
 
function createProgressRecord(oldStats) { 
 
    if (!oldStats) { 
 
        return { 
 
            correct: 0, 
 
            incorrect: 0, 
 
            successfulReviews: 0, 
 
            incorrectSinceCorrect: 0, 
 
            nextReview: 0, 
 
            lastReviewed: 0 
 
        }; 
 
    } 
 
 
    let successfulReviews; 
 
 
    if ( 
        typeof oldStats.successfulReviews === 
        "number" 
    ) { 
 
        successfulReviews = 
            oldStats.successfulReviews; 
 
    } 
    else { 
 
        successfulReviews = 
            Number( 
                oldStats.streak 
            ) || 0; 
 
    } 
 
 
    return { 
 
        correct: 
            Number( 
                oldStats.correct 
            ) || 0, 
 
        incorrect: 
            Number( 
                oldStats.incorrect 
            ) || 0, 
 
        successfulReviews: 
            successfulReviews, 
 
        incorrectSinceCorrect: 
            Number( 
                oldStats.incorrectSinceCorrect 
            ) || 0, 
 
        nextReview: 
            Number( 
                oldStats.nextReview 
            ) || 0, 
 
        lastReviewed: 
            Number( 
                oldStats.lastReviewed 
            ) || 0 
 
    }; 
 
} 
 
 
/* ===================================================== 
   GET REVIEW INTERVAL 
   ===================================================== */ 
 
function getReviewIntervalHours( 
    successfulReviews 
) { 
 
    const index = 
        Math.min( 
            successfulReviews - 1, 
            REVIEW_INTERVALS_HOURS.length - 1 
        ); 
 
 
    return REVIEW_INTERVALS_HOURS[ 
        index 
    ]; 
 
} 
 
 
/* ===================================================== 
   SET NEXT REVIEW 
   ===================================================== */ 
 
function setNextReview( 
    stats, 
    successfulReviews 
) { 
 
    const hours = 
        getReviewIntervalHours( 
            successfulReviews 
        ); 
 
 
    const milliseconds = 
        hours * 
        60 * 
        60 * 
        1000; 
 
 
    stats.nextReview = 
        Date.now() + 
        milliseconds; 
 
 
    stats.lastReviewed = 
        Date.now(); 
 
} 
 
 
/* ===================================================== 
   RECORD TEST RESULT 
   ===================================================== */ 
 
function recordResult(correct) { 
 
    const progress = 
        getProgress(); 
 
 
    const stats = 
        createProgressRecord( 
            progress[currentWord.id] 
        ); 
 
 
    if (correct) { 
 
        stats.correct++; 
 
        stats.successfulReviews++; 
 
        stats.incorrectSinceCorrect = 
            0; 
 
 
        setNextReview( 
            stats, 
            stats.successfulReviews 
        ); 
 
    } 
    else { 
 
        stats.incorrect++; 
 
        stats.incorrectSinceCorrect++; 
 
        stats.successfulReviews = 
            0; 
 
        stats.nextReview = 
            0; 
 
        stats.lastReviewed = 
            Date.now(); 
 
    } 
 
 
    progress[currentWord.id] = 
        stats; 
 
 
    saveProgress( 
        progress 
    ); 
 
} 
 
 
/* ===================================================== 
   GET SELECTED WORDS 
   ===================================================== */ 
 
const savedSelection = 
    localStorage.getItem( 
        "storyVocabSelectedWords" 
    ); 
 
 
if (!savedSelection) { 
 
    window.location.href = 
        "story_vocab_select.html"; 
 
} 
else { 
 
    let selectedIds; 
 
    try { 
 
        selectedIds = 
            JSON.parse( 
                savedSelection 
            ); 
 
    } 
    catch (error) { 
 
        console.error( 
            "Could not read selected Bible vocabulary:", 
            error 
        ); 
 
        selectedIds = []; 
 
    } 
 
 
    selectedWords = 
        selectedIds 
            .map(id => 
                words.find( 
                    word => 
                        String(word.id) === 
                        String(id) 
                ) 
            ) 
            .filter(Boolean); 
 
 
    roundNumber = 1; 
 
    roundIncorrectWords = []; 
 
 
    if ( 
        selectedWords.length === 0 
    ) { 
 
        window.location.href = 
            "story_vocab_select.html"; 
 
    } 
    else { 
 
        showWord(); 
 
    } 
 
} 
 
 
/* ===================================================== 
   GET ENGLISH ROOT ANSWERS 
   ===================================================== */ 
 
/* 
 * Look for the Hebrew root in the gloss files. 
 * 
 * gloss_others.js and gloss_pos.js contain entries such as: 
 * 
 * { 
 *     id: "hayah", 
 *     hebrew: "הָיָה", 
 *     answers: { 
 *         verb: ["to be", "happen", "become"] 
 *     } 
 * } 
 * 
 * If a matching gloss is found, its answers are used. 
 * 
 * If no matching gloss is found, the story data's 
 * eng_root is used instead. 
 */ 
 
 
/* ===================================================== 
   FIND GLOSS ENTRY 
   ===================================================== */ 
 
function findGlossEntry(root) { 
 
    if (!root) { 
 
        return null; 
 
    } 
 
 
    const normalisedRoot = 
        root.trim(); 
 
 
    /* ================================================= 
       SEARCH GLOSS_OTHERS 
       ================================================= */ 
 
    if ( 
        typeof gloss_others !== "undefined" && 
        Array.isArray(gloss_others) 
    ) { 
 
        const match = 
            gloss_others.find( 
                entry => { 
 
                    if ( 
                        !entry || 
                        !entry.hebrew 
                    ) { 
 
                        return false; 
 
                    } 
 
 
                    const forms = 
                        entry.hebrew 
                            .split(/[;,]/) 
                            .map( 
                                form => 
                                    form.trim() 
                            ) 
                            .filter( 
                                form => 
                                    form.length > 0 
                            ); 
 
 
                    return forms.includes( 
                        normalisedRoot 
                    ); 
 
                } 
            ); 
 
 
        if (match) { 
 
            return match; 
 
        } 
 
    } 
 
 
    /* ================================================= 
       SEARCH GLOSS_POS 
       ================================================= */ 
 
    if ( 
        typeof gloss_pos !== "undefined" && 
        Array.isArray(gloss_pos) 
    ) { 
 
        const match = 
            gloss_pos.find( 
                entry => { 
 
                    if ( 
                        !entry || 
                        !entry.hebrew 
                    ) { 
 
                        return false; 
 
                    } 
 
 
                    const forms = 
                        entry.hebrew 
                            .split(/[;,]/) 
                            .map( 
                                form => 
                                    form.trim() 
                            ) 
                            .filter( 
                                form => 
                                    form.length > 0 
                            ); 
 
 
                    return forms.includes( 
                        normalisedRoot 
                    ); 
 
                } 
            ); 
 
 
        if (match) { 
 
            return match; 
 
        } 
 
    } 
 
 
    return null; 
 
} 
 
 
/* ===================================================== 
   GET ANSWERS FROM GLOSS ENTRY 
   ===================================================== */ 
 
function getGlossAnswers(entry) { 
 
    if ( 
        !entry || 
        !entry.answers || 
        typeof entry.answers !== "object" 
    ) { 
 
        return []; 
 
    } 
 
 
    const answers = []; 
 
 
    Object.values( 
        entry.answers 
    ).forEach( 
        value => { 
 
            /* ----------------------------------------- 
               ARRAY OF ANSWERS 
               ----------------------------------------- */ 
 
            if ( 
                Array.isArray(value) 
            ) { 
 
                value.forEach( 
                    answer => { 
 
                        if ( 
                            typeof answer === 
                            "string" && 
                            answer.trim() 
                        ) { 
 
                            answers.push( 
                                answer.trim() 
                            ); 
 
                        } 
 
                    } 
                ); 
 
            } 
 
 
            /* ----------------------------------------- 
               SINGLE ANSWER 
               ----------------------------------------- */ 
 
            else if ( 
                typeof value === "string" && 
                value.trim() 
            ) { 
 
                answers.push( 
                    value.trim() 
                ); 
 
            } 
 
        } 
    ); 
 
 
    return answers; 
 
} 
 
 
/* ===================================================== 
   GET ENGLISH ROOT ANSWERS 
   ===================================================== */ 
 
function getAnswers(word) { 
 
    if (!word) { 
 
        return []; 
 
    } 
 
 
    /* ================================================= 
       TRY GLOSS FILES FIRST 
       ================================================= */ 
 
    const glossEntry = 
        findGlossEntry( 
            word.root 
        ); 
 
 
    if (glossEntry) { 
 
        const glossAnswers = 
            getGlossAnswers( 
                glossEntry 
            ); 
 
 
        if ( 
            glossAnswers.length > 0 
        ) { 
 
            return glossAnswers; 
 
        } 
 
    } 
 
 
    /* ================================================= 
       FALL BACK TO STORY DATA 
       ================================================= */ 
 
    if ( 
        !word.eng_root 
    ) { 
 
        return []; 
 
    } 
 
 
    return word.eng_root 
        .split(",") 
        .map( 
            answer => 
                answer.trim() 
        ) 
        .filter( 
            answer => 
                answer.length > 0 
        ); 
 
} 
 
 
/* ===================================================== 
   SHOW CURRENT WORD 
   ===================================================== */ 
 
function showWord() { 
 
    stopAnswerAnimations(); 
 
 
    currentWord = 
        selectedWords[currentIndex]; 
 
 
    hintsShown = false; 
 
    answerChecked = false; 
 
    previousProgress = null; 
 
 
    resetCheckButtons(); 
 
    /* 
     * Display Hebrew word. 
     */ 
 
    document.getElementById( 
        "testWord" 
    ).textContent = 
        currentWord.root || currentWord.word || ""; 
 
 
    /* 
     * Progress. 
     */ 
 
    document.getElementById( 
        "progress" 
    ).textContent = 
        "Round " + 
        roundNumber + 
        " — Word " + 
        (currentIndex + 1) + 
        " of " + 
        selectedWords.length; 
 
 
    /* 
     * Clear old answers. 
     */ 
 
    document.getElementById( 
        "sections" 
    ).innerHTML = 
        ""; 
 
 
    /* 
     * Clear result. 
     */ 
 
    document.getElementById( 
        "result" 
    ).textContent = 
        ""; 
 
 
    /* 
     * Notes are not currently part of your 
     * story data, but this keeps the HTML compatible 
     * if you add notes later. 
     */ 
 
    document.getElementById( 
        "note" 
    ).textContent = 
        currentWord.notes || ""; 
 
 
    /* 
     * Button visibility. 
     */ 
 
    document.getElementById( 
        "check" 
    ).style.display = 
        "inline-block"; 
 
 
    document.getElementById( 
        "markCorrect" 
    ).style.display = 
        "none"; 
 
 
    document.getElementById( 
        "hint" 
    ).style.display = 
        "inline-block"; 
 
 
    document.getElementById( 
        "clear" 
    ).style.display = 
        "inline-block"; 
 
 
    document.getElementById( 
        "next" 
    ).style.display = 
        "inline-block"; 
 
 
    /* 
     * Get the answers from the gloss files first. 
     * 
     * If the root exists in gloss_others.js or 
     * gloss_pos.js, those glosses are used. 
     * Otherwise eng_root is used. 
     */ 
 
    const answers = 
        getAnswers( 
            currentWord 
        ); 
 
 
    /* 
     * Create one section. 
     */ 
 
    const section = 
        document.createElement( 
            "section" 
        ); 
 
 
    section.className = 
        "section"; 
 
 
    /* 
     * Create answer boxes. 
     */ 
 
    const boxes = 
        document.createElement( 
            "div" 
        ); 
 
 
    boxes.className = 
        "boxes"; 
 
 
    /* 
     * Preserve the same two-box styling used 
     * by the gloss test. 
     */ 
 
    if ( 
        answers.length === 2 
    ) { 
 
        boxes.classList.add( 
            "two" 
        ); 
 
    } 
 
 
    /* 
     * Create one input for every English answer. 
     */ 
 
    answers.forEach(() => { 
 
        const inputWrapper = 
            document.createElement( 
                "div" 
            ); 
 
 
        inputWrapper.className = 
            "input-wrapper"; 
 
 
        const input = 
            document.createElement( 
                "input" 
            ); 
 
        input.type = 
            "text"; 
 
        input.autocomplete = 
            "off"; 
 
 
        const answerDisplay = 
            document.createElement( 
                "span" 
            ); 
 
 
        answerDisplay.className = 
            "answer-display"; 
 
 
        inputWrapper.appendChild( 
            input 
        ); 
 
        inputWrapper.appendChild( 
            answerDisplay 
        ); 
 
 
        /* 
         * Input behaviour. 
         */ 
 
        input.addEventListener( 
            "input", 
            () => { 
 
                stopAnswerAnimations(); 
 
 
                input.classList.remove( 
                    "correct", 
                    "wrong", 
                    "cycling" 
                ); 
 
 
                const display = 
                    input.parentElement 
                        .querySelector( 
                            ".answer-display" 
                        ); 
 
 
                if (display) { 
 
                    display.classList.remove( 
                        "visible" 
                    ); 
 
 
                    display.textContent = 
                        ""; 
 
                } 
 
 
                /* 
                 * Typing after a hint removes 
                 * all hints, just like the gloss test. 
                 */ 
 
                if (hintsShown) { 
 
                    removeHints(); 
 
                    hintsShown = 
                        false; 
 
 
                    document 
                        .getElementById( 
                            "result" 
                        ) 
                        .textContent = 
                        ""; 
 
                } 
 
 
                updateHintVisibility(); 
 
            } 
        ); 
 
 
        boxes.appendChild( 
            inputWrapper 
        ); 
 
    }); 
 
 
    section.appendChild( 
        boxes 
    ); 
 
 
    document 
        .getElementById( 
            "sections" 
        ) 
        .appendChild( 
            section 
        ); 
 
 
    updateHintVisibility(); 
 
} 
 
 
/* ===================================================== 
   CYCLE INCORRECT ANSWERS 
   ===================================================== */ 
 
function startAnswerAnimations() { 
 
    stopAnswerAnimations(); 
 
 
    const section = 
        document.querySelector( 
            "#sections .section" 
        ); 
 
 
    if (!section) { 
        return; 
    } 
 
 
    const answers = 
        getAnswers( 
            currentWord 
        ); 
 
 
    const inputs = [ 
        ...section.querySelectorAll( 
            "input" 
        ) 
    ]; 
 
 
    /* 
     * Correct answers already entered. 
     */ 
 
    const usedAnswers = []; 
 
 
    inputs.forEach(input => { 
 
        if ( 
            input.classList.contains( 
                "correct" 
            ) 
        ) { 
 
            const value = 
                norm( 
                    input.value 
                ); 
 
 
            if (value) { 
 
                usedAnswers.push( 
                    value 
                ); 
 
            } 
 
        } 
 
    }); 
 
 
    /* 
     * Incorrect boxes. 
     */ 
 
    const incorrectInputs = 
        inputs.filter(input => 
            input.classList.contains( 
                "wrong" 
            ) && 
            !input.classList.contains( 
                "hint" 
            ) 
        ); 
 
 
    /* 
     * Find answers which have not already 
     * been entered correctly. 
     */ 
 
    const availableAnswers = 
        answers.filter(answer => { 
 
            const value = 
                norm(answer); 
 
 
            const position = 
                usedAnswers.indexOf( 
                    value 
                ); 
 
 
            if ( 
                position !== -1 
            ) { 
 
                usedAnswers.splice( 
                    position, 
                    1 
                ); 
 
                return false; 
 
            } 
 
 
            return true; 
 
        }); 
 
 
    /* 
     * Cycle each incorrect box between 
     * the user's answer and the correct answer. 
     */ 
 
    incorrectInputs.forEach( 
        ( 
            input, 
            answerIndex 
        ) => { 
 
            const correctAnswer = 
                availableAnswers[ 
                    answerIndex 
                ]; 
 
 
            if (!correctAnswer) { 
                return; 
            } 
 
 
            const guessedAnswer = 
                input.value; 
 
 
            const wrapper = 
                input.parentElement; 
 
 
            const display = 
                wrapper.querySelector( 
                    ".answer-display" 
                ); 
 
 
            if (!display) { 
                return; 
            } 
 
 
            let showingCorrect = 
                false; 
 
 
            display.textContent = 
                guessedAnswer; 
 
 
            display.classList.add( 
                "visible" 
            ); 
 
 
            input.classList.add( 
                "cycling" 
            ); 
 
 
            const interval = 
                setInterval( 
                    () => { 
 
                        display.classList.remove( 
                            "visible" 
                        ); 
 
 
                        const timeout = 
                            setTimeout( 
                                () => { 
 
                                    if ( 
                                        showingCorrect 
                                    ) { 
 
                                        display.textContent = 
                                            guessedAnswer; 
 
                                        showingCorrect = 
                                            false; 
 
                                    } 
                                    else { 
 
                                        display.textContent = 
                                            correctAnswer; 
 
                                        showingCorrect = 
                                            true; 
 
                                    } 
 
 
                                    display.classList.add( 
                                        "visible" 
                                    ); 
 
                                }, 
                                250 
                            ); 
 
 
                        answerAnimationTimeouts.push( 
                            timeout 
                        ); 
 
                    }, 
                    2000 
                ); 
 
 
            answerAnimations.push( 
                interval 
            ); 
 
        } 
    ); 
 
} 
 
 
/* ===================================================== 
   STOP ANSWER ANIMATIONS 
   ===================================================== */ 
 
function stopAnswerAnimations() { 
 
    answerAnimations.forEach( 
        interval => 
            clearInterval( 
                interval 
            ) 
    ); 
 
 
    answerAnimations = []; 
 
 
    answerAnimationTimeouts.forEach( 
        timeout => 
            clearTimeout( 
                timeout 
            ) 
    ); 
 
 
    answerAnimationTimeouts = []; 
 
 
    document 
        .querySelectorAll( 
            ".answer-display" 
        ) 
        .forEach(display => { 
 
            display.classList.remove( 
                "visible" 
            ); 
 
 
            display.textContent = 
                ""; 
 
        }); 
 
 
    document 
        .querySelectorAll( 
            "#sections input" 
        ) 
        .forEach(input => { 
 
            input.classList.remove( 
                "cycling" 
            ); 
 
        }); 
 
} 
 
 
/* ===================================================== 
   CHECK ANSWERS 
   ===================================================== */ 
 
function checkAnswers() { 
 
    const answers = 
        getAnswers( 
            currentWord 
        ); 
 
 
    const inputs = [ 
        ...document.querySelectorAll( 
            "#sections input" 
        ) 
    ]; 
 
 
    /* 
     * Make a copy so that duplicate answers 
     * are handled correctly. 
     */ 
 
    const remaining = 
        answers.map( 
            norm 
        ); 
 
 
    let score = 0; 
 
 
    inputs.forEach(input => { 
 
        input.classList.remove( 
            "correct", 
            "wrong" 
        ); 
 
 
        const value = 
            norm( 
                input.value 
            ); 
 
 
        if (!value) { 
 
            input.classList.add( 
                "wrong" 
            ); 
 
            return; 
 
        } 
 
 
        const position = 
            remaining.indexOf( 
                value 
            ); 
 
 
        if ( 
            position >= 0 
        ) { 
 
            input.classList.add( 
                "correct" 
            ); 
 
 
            remaining.splice( 
                position, 
                1 
            ); 
 
 
            score++; 
 
        } 
        else { 
 
            input.classList.add( 
                "wrong" 
            ); 
 
        } 
 
    }); 
 
 
    return { 
        score: score, 
        total: answers.length 
    }; 
 
} 
 
 
/* ===================================================== 
   CHECK BUTTON 
   ===================================================== */ 
 
document.getElementById( 
    "check" 
).onclick = () => { 
 
    document.getElementById( 
        "markCorrect" 
    ).style.display = 
        "inline-block"; 
 
 
    document.getElementById( 
        "check" 
    ).style.display = 
        "none"; 
 
 
    const result = 
        checkAnswers(); 
 
 
    /* 
     * Only the first check counts towards 
     * the SRS result. 
     */ 
 
    if (!answerChecked) { 
 
        const progress = 
            getProgress(); 
 
 
        const stats = 
            createProgressRecord( 
                progress[currentWord.id] 
            ); 
 
 
        /* 
         * Save progress from before this 
         * question was recorded. 
         */ 
 
        previousProgress = { 
 
            correct: 
                stats.correct, 
 
            incorrect: 
                stats.incorrect, 
 
            successfulReviews: 
                stats.successfulReviews, 
 
            incorrectSinceCorrect: 
                stats.incorrectSinceCorrect, 
 
            nextReview: 
                stats.nextReview, 
 
            lastReviewed: 
                stats.lastReviewed 
 
        }; 
 
 
        /* 
         * Record the actual result. 
         */ 
 
        recordResult( 
            result.score === 
            result.total 
        ); 
 
 
        /* 
         * Add incorrect words to the 
         * next round. 
         */ 
 
        if ( 
            result.score !== 
            result.total 
        ) { 
 
            if ( 
                !roundIncorrectWords.some( 
                    word => 
                        String(word.id) === 
                        String(currentWord.id) 
                ) 
            ) { 
 
                roundIncorrectWords.push( 
                    currentWord 
                ); 
 
            } 
 
        } 
 
 
        answerChecked = 
            true; 
 
    } 
 
 
    /* 
     * Completely correct. 
     */ 
 
    if ( 
        result.score === 
        result.total 
    ) { 
 
        document.getElementById( 
            "result" 
        ).textContent = 
            "Excellent — all " + 
            result.total + 
            " roots are correct!"; 
 
 
        document.getElementById( 
            "result" 
        ).style.color = 
            "#198754"; 
 
 
        document.getElementById( 
            "markCorrect" 
        ).style.display = 
            "none"; 
 
    } 
    else { 
 
        document.getElementById( 
            "result" 
        ).textContent = 
            result.score + 
            "/" + 
            result.total + 
            " correct. The red boxes need another look."; 
 
 
        document.getElementById( 
            "result" 
        ).style.color = 
            "#dc3545"; 
 
    } 
 
 
    startAnswerAnimations(); 
 
}; 
 
 
/* ===================================================== 
   MARK CORRECT 
   ===================================================== */ 
 
document.getElementById( 
    "markCorrect" 
).onclick = () => { 
 
    stopAnswerAnimations(); 
 
 
    const progress = 
        getProgress(); 
 
 
    /* 
     * Restore progress from before 
     * the question was checked. 
     */ 
 
    if (previousProgress) { 
 
        progress[currentWord.id] = { 
 
            correct: 
                previousProgress.correct, 
 
            incorrect: 
                previousProgress.incorrect, 
 
            successfulReviews: 
                previousProgress.successfulReviews, 
 
            incorrectSinceCorrect: 
                previousProgress.incorrectSinceCorrect, 
 
            nextReview: 
                previousProgress.nextReview, 
 
            lastReviewed: 
                previousProgress.lastReviewed 
 
        }; 
 
    } 
 
 
    /* 
     * Perform exactly one successful 
     * SRS review. 
     */ 
 
    const stats = 
        createProgressRecord( 
            progress[currentWord.id] 
        ); 
 
 
    stats.correct++; 
 
    stats.successfulReviews++; 
 
    stats.incorrectSinceCorrect = 
        0; 
 
 
    setNextReview( 
        stats, 
        stats.successfulReviews 
    ); 
 
 
    progress[currentWord.id] = 
        stats; 
 
 
    /* 
     * Remove the word from the incorrect 
     * words for this round. 
     */ 
 
    roundIncorrectWords = 
        roundIncorrectWords.filter( 
            word => 
                String(word.id) !== 
                String(currentWord.id) 
        ); 
 
 
    saveProgress( 
        progress 
    ); 
 
 
    /* 
     * Hide Mark Correct. 
     */ 
 
    document.getElementById( 
        "markCorrect" 
    ).style.display = 
        "none"; 
 
 
    /* 
     * Restore Check. 
     */ 
 
    document.getElementById( 
        "check" 
    ).style.display = 
        "inline-block"; 
 
 
    /* 
     * Make every answer green. 
     */ 
 
    document 
        .querySelectorAll( 
            "#sections input" 
        ) 
        .forEach(input => { 
 
            input.classList.remove( 
                "wrong", 
                "cycling" 
            ); 
 
 
            input.classList.add( 
                "correct" 
            ); 
 
        }); 
 
 
    /* 
     * Confirmation. 
     */ 
 
    const result = 
        document.getElementById( 
            "result" 
        ); 
 
 
    result.textContent = 
        "Marked correct — this counts as a normal correct review."; 
 
 
    result.style.color = 
        "#198754"; 
 
}; 
 
 
/* ===================================================== 
   HINT BUTTON 
   ===================================================== */ 
 
document.getElementById( 
    "hint" 
).onclick = () => { 
 
    resetCheckButtons(); 
 
    stopAnswerAnimations(); 
 
 
    if (!hintsShown) { 
 
        giveHints(); 
 
        document.getElementById( 
            "result" 
        ).textContent = 
            "Hint given — the remaining answers have been revealed."; 
 
 
        document.getElementById( 
            "result" 
        ).style.color = 
            "#b45309"; 
 
 
        hintsShown = 
            true; 
 
    } 
    else { 
 
        removeHints(); 
 
        document.getElementById( 
            "result" 
        ).textContent = 
            "Hints removed."; 
 
 
        document.getElementById( 
            "result" 
        ).style.color = 
            "#667085"; 
 
 
        hintsShown = 
            false; 
 
    } 
 
}; 
 
 
/* ===================================================== 
   GIVE HINTS 
   ===================================================== */ 
 
function giveHints() { 
 
    const answers = 
        getAnswers( 
            currentWord 
        ); 
 
 
    const inputs = [ 
        ...document.querySelectorAll( 
            "#sections input" 
        ) 
    ]; 
 
 
    /* 
     * Find answers already entered correctly. 
     */ 
 
    const correctAnswers = []; 
 
 
    inputs.forEach(input => { 
 
        if ( 
            !input.classList.contains( 
                "hint" 
            ) 
        ) { 
 
            const value = 
                norm( 
                    input.value 
                ); 
 
 
            if ( 
                value && 
                answers 
                    .map(norm) 
                    .includes(value) 
            ) { 
 
                correctAnswers.push( 
                    value 
                ); 
 
            } 
 
        } 
 
    }); 
 
 
    /* 
     * Find remaining answers. 
     */ 
 
    const remaining = []; 
 
 
    answers.forEach(answer => { 
 
        const value = 
            norm( 
                answer 
            ); 
 
 
        const position = 
            correctAnswers.indexOf( 
                value 
            ); 
 
 
        if ( 
            position !== -1 
        ) { 
 
            correctAnswers.splice( 
                position, 
                1 
            ); 
 
        } 
        else { 
 
            remaining.push( 
                answer 
            ); 
 
        } 
 
    }); 
 
 
    /* 
     * Find empty or incorrect boxes. 
     */ 
 
    const availableInputs = 
        inputs.filter(input => { 
 
            if ( 
                input.classList.contains( 
                    "hint" 
                ) 
            ) { 
 
                return false; 
 
            } 
 
 
            const value = 
                norm( 
                    input.value 
                ); 
 
 
            if (!value) { 
                return true; 
            } 
 
 
            return !answers 
                .map(norm) 
                .includes(value); 
 
        }); 
 
 
    /* 
     * Fill the available boxes with 
     * the remaining correct answers. 
     */ 
 
    let hintIndex = 
        0; 
 
 
    availableInputs.forEach( 
        input => { 
 
            if ( 
                hintIndex < 
                remaining.length 
            ) { 
 
                input.value = 
                    remaining[ 
                        hintIndex 
                    ]; 
 
 
                input.classList.remove( 
                    "wrong" 
                ); 
 
 
                input.classList.add( 
                    "hint" 
                ); 
 
 
                hintIndex++; 
 
            } 
 
        } 
    ); 
 
} 
 
 
/* ===================================================== 
   REMOVE HINTS 
   ===================================================== */ 
 
function removeHints() { 
 
    document 
        .querySelectorAll( 
            "#sections input.hint" 
        ) 
        .forEach(input => { 
 
            input.value = 
                ""; 
 
 
            input.classList.remove( 
                "hint" 
            ); 
 
        }); 
 
 
    updateHintVisibility(); 
 
} 
 
 
/* ===================================================== 
   MANUAL AUDIO REPLAY 
   ===================================================== */ 
 
audioIconEl.addEventListener( 
    "click", 
    event => { 
 
        event.stopPropagation(); 
 
 
        if ( 
            currentWord && 
            currentWord.root 
        ) { 
 
            speakHebrew( 
                currentWord.root 
            ); 
 
        } 
 
    } 
); 
 
 
/* ===================================================== 
   UPDATE HINT BUTTON VISIBILITY 
   ===================================================== */ 
 
function updateHintVisibility() { 
 
    const inputs = [ 
        ...document.querySelectorAll( 
            "#sections input" 
        ) 
    ]; 
 
 
    const anyEmpty = 
        inputs.some( 
            input => 
                input.value.trim() === "" 
        ); 
 
 
    document.getElementById( 
        "hint" 
    ).style.display = 
        anyEmpty 
            ? "inline-block" 
            : "none"; 
 
} 
 
 
/* ===================================================== 
   CLEAR ANSWERS 
   ===================================================== */ 
 
document.getElementById( 
    "clear" 
).onclick = () => { 
 
    stopAnswerAnimations(); 
 
 
    document 
        .querySelectorAll( 
            "#sections input" 
        ) 
        .forEach(input => { 
 
            input.value = 
                ""; 
 
 
            input.classList.remove( 
                "correct", 
                "wrong", 
                "hint", 
                "cycling" 
            ); 
 
        }); 
 
 
    document 
        .querySelectorAll( 
            ".answer-display" 
        ) 
        .forEach(display => { 
 
            display.textContent = 
                ""; 
 
 
            display.classList.remove( 
                "visible" 
            ); 
 
        }); 
 
 
    hintsShown = 
        false; 
 
 
    resetCheckButtons(); 
 
 
    document.getElementById( 
        "result" 
    ).textContent = 
        ""; 
 
 
    updateHintVisibility(); 
 
}; 
 
 
/* ===================================================== 
   NEXT WORD 
   ===================================================== */ 
 
document.getElementById( 
    "next" 
).onclick = () => { 
 
    stopAnswerAnimations(); 
 
 
    /* 
     * Move to the next word. 
     */ 
 
    currentIndex++; 
 
 
    /* 
     * More words remain in this round. 
     */ 
 
    if ( 
        currentIndex < 
        selectedWords.length 
    ) { 
 
        showWord(); 
 
        return; 
 
    } 
 
 
    /* 
     * End of round. 
     */ 
 
    if ( 
        roundIncorrectWords.length === 0 
    ) { 
 
        document.getElementById( 
            "testPage" 
        ).style.display = 
            "none"; 
 
 
        document.getElementById( 
            "finished" 
        ).style.display = 
            "block"; 
 
 
        return; 
 
    } 
 
 
    /* 
     * Start another round containing 
     * only the incorrect words. 
     */ 
 
    selectedWords = 
        [...roundIncorrectWords]; 
 
 
    roundIncorrectWords = []; 
 
    roundNumber++; 
 
    currentIndex = 0; 
 
 
    showWord(); 
 
}; 
 
 
/* ===================================================== 
   EXIT TEST 
   ===================================================== */ 
 
document.getElementById( 
    "backToSelection" 
).onclick = () => { 
 
    window.location.href = 
        "story_vocab_select.html"; 
 
}; 
 
 
/* ===================================================== 
   NEW TEST 
   ===================================================== */ 
 
document.getElementById( 
    "newTest" 
).onclick = () => { 
 
    localStorage.removeItem( 
        "storyVocabSelectedWords" 
    ); 
 
 
    window.location.href = 
        "story_vocab_select.html"; 
 
};