const story_Data = [
    story_3_data,
    story_4_data,
    story_5_data,
    story_6_data,
    story_7_data,
    story_8_data,
    story_9_data,
    story_10_data,
    story_11_data,
    story_12_data,
    story_13_data,
    story_14_data,
    story_15_data,
    story_16_data,
    story_17_data,
    story_18_data,
    story_19_data,
    story_20_data,
    story_21_data,
    story_22_data,
    story_23_data,
    story_24_data,
    story_25_data,
    story_26_data,
    story_27_data,
    story_28_data,
    story_29_data,
    story_30_data,
    story_31_data,
    story_32_data,
    story_33_data,
    story_34_data,
    story_35_data,
    story_36_data,
    story_37_data,
    story_38_data,
    story_39_data,
    story_40_data
];


const storyTitles = [
    "The king and the horse",
    "The banquet",
    "Camels and donkeys",
    "The Vessels",
    "The War",
    "The goat",
    "The gift",
    "The fields",
    "The garden",
    "The well",
    "There's no wine",
    "The price is no good",
    "The wine merchant",
    "The Egyptian wine",
    "The king's officers",
    "Bread from king of Moab",
    "The king's delicacies",
    "Money for the temple",
    "The horse and the temple",
    "The horse worshippers",
    "The prophet",
    "The horse is cursed",
    "A wife for the prince",
    "The princes wife",
    "The prince and his wife in Moab",
    "The food in the pit",
    "The beasts in the pit",
    "A gift from the king of Moab",
    "The king's officials in Moab",
    "The king's dream",
    "The wise men",
    "the king of Sheba",
    "Gifts from the Queen of Sheba",
    "The horse in Egypt",
    "The king in Egypt",
    "The horse and the camels",
    "The horse in the mountains",
    "Many camels"
];


const STORY_INFO = {};


story_Data.forEach(
    (data, index) => {

        const storyName =
            `story_${index + 1}`;

        STORY_INFO[storyName] = {

            title:
                storyTitles[index],

            data:
                data

        };

    }
);