const bible_Data = [
    bible_3_data,
    bible_4_data,
    bible_5_data,
    bible_6_data,
    bible_7_data,
    bible_8_data,
    bible_9_data,
    bible_10_data,
    bible_11_data,
    bible_12_data,
    bible_13_data,
    bible_14_data,
    bible_15_data,
    bible_16_data,
    bible_17_data,
    bible_18_data,
    bible_19_data,
    bible_20_data,
    bible_21_data,
    bible_22_data,
    bible_23_data,
    bible_24_data,
    bible_25_data,
    bible_26_data,
    bible_27_data,
    bible_28_data,
    bible_29_data,
    bible_30_data,
    bible_31_data,
    bible_32_data,
    bible_33_data,
    bible_34_data,
    bible_35_data,
    bible_36_data,
    bible_37_data,
    bible_38_data,
    bible_39_data,
    bible_40_data
];


const storyTitles = [
    "Creation, part 1",
    "Creation, part 2",
    "Adam and Eve",
    "The serpent",
    "Cain and Abel",
    "The flood, part 1",
    "The flood, part 2",
    "Tower of Babel",
    "Abraham and Sarah",
    "The binding of Isaac, part 1",
    "The binding of Isaac, part 2",
    "Jacob and Esau, part 1",
    "Jacob and Esau, part 2",
    "Jacob and Rachel",
    "Jocab, Rachel, and Leah",
    "Joseph and his brothers",
    "The Israelites suffering in Egypt",
    "Moses",
    "The burning bush",
    "The splitting of the sea",
    "Rahab",
    "Samson's wedding, part 1",
    "Samson's wedding, part 2",
    "Hannah",
    "The people demand a king",
    "Samuel anoints David, part 1",
    "Samuel anoints David, part 2",
    "Solomon's judgment, part 1",
    "Solomon's judgment, part 2",
    "The Queen of Sheba",
    "Elisha and the widow",
    "Jonah, part 1",
    "Jonah, part 2",
    "Ruth, part 1",
    "Ruth, part 2",
    "Esther, part 1",
    "Esther, part 2",
    "Daniel",
];


const STORY_INFO = {};


bible_Data.forEach(
    (data, index) => {

        const storyName =
            `creation_${index + 1}`;

        STORY_INFO[storyName] = {

            title:
                storyTitles[index],

            data:
                data

        };

    }
);