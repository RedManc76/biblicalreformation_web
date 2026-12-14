
document.addEventListener('DOMContentLoaded', function () {
    jQuery(function ($) {

        var quote_open_prayer = $('#quote_open_prayer');
        var quote_watch = $('#quote_watch');
        var quote_read = $('#quote_read');
        var quote_meditate = $('#quote_meditate');
        var quote_further = $('#quote_further');
        var quote_close_prayer = $('#quote_close_prayer');
        var session_button = $('.sessionButton')
        var drawer_button = $('.drawer-button')
        var intro_video = $('#intro_video')
        var intro = $('.intro')
        var sessions = $('.accordian_container')
        var session_title = $('#session_title')
        var session_video_title = $('.session_video_title')

        var session_mode = 0

        // Add text to the selected element

        function change_session(session) {
            intro.hide();
            if (window.screen.width >= 768) {
                sessions.css('display', 'flex');
            } else {
                sessions.css('display', 'block');
            }
            intro_video.attr('src', '');
            unfocus_button(session_mode);
            session_mode = session;
            session_title.text("Session " + session + " Workflow");
            change_session_video(video_src_array[session])
            session_video_title.text(video_title_array[session]);
            quote_open_prayer.html(open_prayer_array[session]);
            getEsvText(read_array[session]).then(result => quote_read.text(result));
            quote_watch.html(watch_array[session]);
            quote_meditate.html(meditate_array[session]);
            quote_further.html(further_array[session]);
            quote_close_prayer.html(close_prayer_array[session]);


            $('.video_chapter').on('click', async function () {
                var buttonText = $(this).text().trim();
                console.log(buttonText);

                setTimeout(async function () {
                    try {
                        const lite_youtube = document.querySelectorAll('lite-youtube');
                        const lite_youtube_player = lite_youtube[1];
                        if (lite_youtube_player) {
                            const player = await lite_youtube_player.getYTPlayer();
                            player.seekTo(getTimeInSeconds(buttonText)); // Jump to 60 seconds
                        } else {
                            console.error('Lite YouTube players not found.');
                        }
                    } catch (error) {
                        console.error('Error accessing Lite YouTube player:', error);
                    }
                }, 100);

            });

        }

        session_button.click(function () {
            change_session($(this).data('session'));
        });

        drawer_button.on('click', function () {
            focus_button(session_mode)
        });

        function focus_button(session) {
            $('.sessionButton[data-session="' + session + '"]').css({
                'box-shadow': '0 0.5em 0.5em -0.4em var(--hover)',
                'transform': 'translateY(-0.25em)',
                'opacity': '0.8',
                'color': '#e5ff60'
            });
        }

        function unfocus_button(session) {
            $('.sessionButton[data-session="' + session + '"]').css({
                'box-shadow': 'none',
                'transform': 'translateY(0em)',
                'opacity': '1',
                'color': '#ffa260'
            });
        }

        function getEsvText(passage) {
            const params = new URLSearchParams({
                q: passage,
                'include-headings': false,
                'include-footnotes': false,
                'include-verse-numbers': true,
                'include-short-copyright': true,
                'include-passage-references': true
            });

            const headers = new Headers({
                'Authorization': `Token ${'ee78fa7f093ae48f039244b30c9100a02e73f142'}`
            });

            const url = new URL('https://api.esv.org/v3/passage/text/');
            url.search = params;

            return fetch(url, { headers })
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return response.json();
                })
                .then(data => {
                    const passages = data.passages;
                    return passages[0] ? passages[0].trim() : 'Error: Passage not found';
                })
                .catch(error => {
                    console.error('Error:', error);
                    return 'Error: An error occurred while fetching data.';
                });
        }

        function change_session_video(video) {
            // Find the existing lite-youtube element within the center_video_container div
            var existingLiteYouTube = $('.right_video_container lite-youtube');

            var mainVieo = $('.center_video_container lite-youtube');
            mainVieo[0].pauseVideo()

            // Check if the existing element is found
            if (existingLiteYouTube.length > 0) {
                // Remove the existing lite-youtube element
                existingLiteYouTube.remove();

                // Create a new lite-youtube element with the new videoid
                var newLiteYouTube = $('<lite-youtube videoid="' + video + '" playlabel="Introduction to John Commentary" js-api></lite-youtube>');

                // Append the new lite-youtube element to the center_video_container div
                $('.right_video_container').append(newLiteYouTube);
            }
        }

        function getTimeInSeconds(full_string) {
            // Split the time string into minutes and seconds
            var indexOfTime = full_string.lastIndexOf('-');
            var time_string = full_string.substr(indexOfTime + 1).trim();
            var timeParts = time_string.split(':');

            if (timeParts.length !== 2) {
                // Invalid time format
                console.error('Invalid time format. Expected "m:ss".');
                return 0;
            }

            // Extract minutes and seconds
            var minutes = parseInt(timeParts[0], 10);
            var seconds = parseInt(timeParts[1], 10);

            if (isNaN(minutes) || isNaN(seconds)) {
                // Invalid numeric values
                console.error('Invalid numeric values for minutes or seconds.');
                return 0;
            }

            // Calculate total seconds
            var totalSeconds = minutes * 60 + seconds;
            return totalSeconds;
        }

    });

});

document.addEventListener('DOMContentLoaded', function () {
    jQuery(function ($) {

        create_session_1(1);
        create_session_2(2);
        create_session_3(3);
        create_session_4(4);
        create_session_5(5);
        create_session_6(6);
        create_session_7(7);
        create_session_8(8);
        create_session_9(9);
        create_session_10(10);
        create_session_11(11);
        create_session_12(12);
        create_session_13(13);
        create_session_14(14);
        create_session_15(15);
        create_session_16(16);
        create_session_17(17);
        create_session_18(18);
        create_session_19(19);
        create_session_20(20);
        create_session_21(21);
        create_session_22(22);
        create_session_23(23);
        create_session_24(24);
        create_session_25(25);
        create_session_26(26);
        create_session_27(27);
        create_session_28(28);
        create_session_29(29);
        create_session_30(30);
        create_session_31(31);
        create_session_32(32);
        create_session_33(33);
        create_session_34(34);
        create_session_35(35);
        create_session_36(36);
        create_session_37(37);
        create_session_38(38);
        create_session_39(39);
        create_session_40(40);
        create_session_41(41);
        create_session_42(42);
        create_session_43(43);
        create_session_44(44);
        create_session_45(45);
        create_session_46(46);
        create_session_47(47);
        create_session_48(48);
        create_session_49(49);
        create_session_50(50);

        function add_main_video(index, text) { video_src_array[index] = text; }
        function add_video_title(index, text) { video_title_array[index] = text; }
        function add_reading(index, text) { read_array[index] = text; }
        function add_open_prayer(index, text) { open_prayer_array[index] = open_prayer_array[index] + "<h2 class='quote'>" + text + "</h2>"; }
        function add_watch_title(index, text) { watch_array[index] = watch_array[index] + "<h2 class='title'>" + text + "</h2>"; }
        function add_watch_topic(index, text) { watch_array[index] = watch_array[index] + "<div><button class='video_chapter'>" + text + "</button></div>"; }
        function add_watch_term(index, text) { watch_array[index] = watch_array[index] + "<h2 class='quote'>" + text + "</h2>"; }
        function add_meditate_question(index, text) { meditate_array[index] = meditate_array[index] + "<h2 class='quote'>" + text + "</h2>"; }
        function add_close_prayer(index, text) { close_prayer_array[index] = close_prayer_array[index] + "<h2 class='quote'>" + text + "</h2>"; }
        function add_further_title(index, text) { further_array[index] = further_array[index] + "<h2 class='title'>" + text + "</h2>"; }
        function add_further_link(index, link, text) { further_array[index] = further_array[index] + "<a href='" + link + "' target='_blank'><h2 class='link'>" + text + "</h2></a>"; }
        function add_close_prayer_link(index, link_desktop, link_mobile, text) {
            if (window.screen.width >= 768) {
                close_prayer_array[index] = close_prayer_array[index] + "<a href='" + link_desktop + "'><h2 class='link'>" + text + "</h2></a>";
            } else {
                close_prayer_array[index] = close_prayer_array[index] + "<a href='" + link_mobile + "'><h2 class='link'>" + text + "</h2></a>";
            }
        }

        function create_session_1(index) {

            add_main_video(index, "EMCcMIa9PKI");
            add_video_title(index, "The Word");
            add_reading(index, "John 1:1-18");

            add_open_prayer(index, "Almighty God, as I begin this study to learn who you are and what you have done, please assist me in comprehending everything I read and hear. Please show yourself to me and make your love for me evident. Amen.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Introducing the Word - 0:25");
            add_watch_topic(index, "Beyond Expectations - 2:23");
            add_watch_topic(index, "The Unique God - 4:48");
            add_watch_topic(index, "The knowable God - 7:00");
            add_watch_topic(index, "Biblical Authenticity - 9:45");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Monotheism: a religion or belief that claims that God is one being; simply put, there is only one God.");
            add_watch_term(index, "Godhead: a term used to describe God in his essential being, one nature but in three persons.");

            add_meditate_question(index, "1. Almighty God, as I begin this study to learn who you are and what you have done, please assist me in comprehending everything I read and hear. Please show yourself to me and make your love for me evident. Amen. massive this universe that we live in is.");
            add_meditate_question(index, "2. Spend a few moments imagining what sort of being would have the power and skill to design and create it.");
            add_meditate_question(index, "3. Now spend a few moments to consider that this awesome being has a desire to know you and to reveal himself to you.");

            add_close_prayer(index, "Thank you, God, for creating me and for wanting to know me. Im not even sure if this is all real, but if it is and you want to know me, please make yourself known to me. Help me understand all I've heard and keep me safe until next time. Amen.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=0G2S5ziDcO0', 'Trinity Explained');
            add_further_link(index, 'https://www.youtube.com/watch?v=Doi8JxJOtgE&t=683s', 'Biblical Authenticity');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=XRwupHsCUBg', 'Sermon - In the beginning was the Word');

        }

        function create_session_2(index) {

            add_main_video(index, "t1uavwvdTLQ");
            add_video_title(index, "Light of the world");
            add_reading(index, "John 1:1-18");

            add_open_prayer(index, "Almighty God, thank you for all you taught me about the Word in our last session. Please help me to see and understand more about the Word and what it all means for me. Amen.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "The Creator - 0:25");
            add_watch_topic(index, "The Creation - 2:36");
            add_watch_topic(index, "The Life - 4:23");
            add_watch_topic(index, "The Light - 5:47");
            add_watch_topic(index, "The Prophets - 7:37");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Prophecy: the foretelling of a future event before it has happened.");
            add_watch_term(index, "The Word: The Word is God, one of the three divine persons of the Trinity who would take on human nature as Jesus Christ.");

            add_meditate_question(index, "1. Has it occurred to you that, as God has created you, he owns you and therefore has a right to know what you have done with the life he granted you? Is this a cause for concern?");
            add_meditate_question(index, "2. Every human being worships something. It's the one thing you love first and foremost, the primary motivation for your life. Do you worship God or something else?");
            add_meditate_question(index, "3. Why is it that people who have everything this world can offer are the most dissatisfied and empty?");
            add_meditate_question(index, "4. Have you considered the fact that your life is borrowed and that only God has life in himself? What are the implications of this for you?");
            add_meditate_question(index, "5. Watch some of the videos in the further study section about the immense odds that the prophecies of the coming Word would be filfilled. Whats if anything is keeping you believing the evidence?");
            add_meditate_question(index, "6. Why is it that God gave over 300 recorded prophecies of the Word's coming and Mohammed, Buddha, Confucius, etc. received none?");

            add_close_prayer(index, "Thank you, God, for making a way for the darkness that has infected humanity through our sin to be erradicated. Help me to understand what I have read today, and I ask that you come and eliminate the darkness that has control of my life. Amen.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=x3V42MW3EjE', 'Worship creation not the creator');
            add_further_link(index, 'https://www.youtube.com/watch?v=pn69quaqWO8', 'Worship of God');
            add_further_link(index, 'https://www.youtube.com/watch?v=x1GgGyV8ZQc&t=188s', 'Hopeless Without Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=NWaLb_-MOxI', 'The light of the world');
            add_further_link(index, 'https://www.youtube.com/watch?v=2WDOOt4qZL0', 'Impossible odds');
            add_further_link(index, 'https://www.youtube.com/watch?v=3gr4kn2tf_k', 'Odds of 48 prophecies being fulfilled');

        }

        function create_session_3(index) {

            add_main_video(index, "BiYsqQv8RlE");
            add_video_title(index, "The plan of salvation");
            add_reading(index, "John 1:1-18");

            add_open_prayer(index, "Almighty God, thank you for inspiring me to continue my studies. Please let me learn more about you and myself today. Help me believe what your word says and assess my own life in light of it.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Darkness - 0:25");
            add_watch_topic(index, "'True' Light - 2:11");
            add_watch_topic(index, "Man's Corruption - 4:05");
            add_watch_topic(index, "God's Salvation - 6:59");
            add_watch_topic(index, "New Birth - 9:30");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Sin: lawlessness, i.e., the violation of God's moral law.");
            add_watch_term(index, "Messiah: the promised saviour and king of Gods people");

            add_meditate_question(index, "1. Have you asked yourself, Who am I? And why am I here? If someone had the answer, would you want to know?");
            add_meditate_question(index, "2. Have you considered that there is a darkness inside of you that drives you to do what you know to be wrong? If there was a light that could overcome this darkness, would you seek it?");
            add_meditate_question(index, "3. What would compel God to come into his own creation to rescue you?");
            add_meditate_question(index, "4. Is it possible you have been suppressing the knowledge you have of God without knowing it?");
            add_meditate_question(index, "5. Consider how ungrateful it was for God's people to reject him, though he came to save them.");
            add_meditate_question(index, "6. If God is the only one who can transform your heart, would you ask him to do this for you? Why?");

            add_close_prayer(index, "Thank you, God, for your kindness in sending your Son into this world to seek and save the lost. Sorry that I have rejected you like many people have before. Help me to understand the love and kindness you have shown me, and may your light overcome the darkness in my life. Amen.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=YECNi781OIA', 'Supression of truth');
            add_further_link(index, 'https://www.youtube.com/watch?v=QNDQMUjk-8A', 'We all sin');
            add_further_link(index, 'https://www.youtube.com/watch?v=3sNzzd1_77A', 'Born Again');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=cufnp5qn_Vs', 'Fall of Man');
            add_further_link(index, 'https://www.youtube.com/watch?v=sekGE1EiCvE', 'Jesus: The Divine Light');

        }

        function create_session_4(index) {

            add_main_video(index, "Qf5A_E3uh44");
            add_video_title(index, "The Word became flesh");
            add_reading(index, "John 1:1-18");

            add_open_prayer(index, "Almighty God, Thank you for the desire you have given me to continue to seek you out. There have been some hard things to understand, so I ask for your help today as I read, watch, and meditate on your word. Help me to look beyond the intellectual questions and see the heart of love you have for me and your creation. Amen.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "The Word became flesh - 0:25");
            add_watch_topic(index, "Person of Jesus Christ - 2:59");
            add_watch_topic(index, "Eyewitness - 5:14");
            add_watch_topic(index, "The Son - 6:20");
            add_watch_topic(index, "Law and Grace - 8:15");
            add_watch_topic(index, "God with us - 11:09");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Godhead: a term used to describe God in his essential being, one nature but in three persons.");
            add_watch_term(index, "Hell: the eternal destiny of those who continue in their rebellion against God.");
            add_watch_term(index, "Law: God's moral code by which he expects us to order our lives.");
            add_watch_term(index, "Grace: to be granted forgiveness and reconciliation that we do not deserve and to escape the punishment we do.");
            add_watch_term(index, "Gospel: the good news. The proclaimation of what God has done to rescue guilty sinners from judgement and redeem them for himself.");

            add_meditate_question(index, "1. Does the seemingly impossible nature of what God has done drive you away from God, or does it draw you to him? Is your response correct?");
            add_meditate_question(index, "2. If someone goes to extreme lengths to help us, what does it say about how much they love us?");
            add_meditate_question(index, "3. How important do you think it is that the life of Jesus is not recorded centuries after the event but by eyewitnesses of his life? Why do you think God did it this way?");
            add_meditate_question(index, "4. The Bible tells us that God redeemed us not with silver and gold but by giving his most treasured possession, his Son. Would we do that for a friend, nevermind someone who rejects you?");
            add_meditate_question(index, "5. A cancer cure is meaningless to you if you do not have the disease. Likewise, the salvation offered through the death of God's son is irrelevant to you if you do not recognise you need it. Do you recognise your need?");
            add_meditate_question(index, "6. Human beings are made to treasure relationships above all other things. If God desires a relationship with us, is this not what we would expect?");
            add_meditate_question(index, "7. Think of some celebrated person who you consider highly. Imagine if they went to great lengths to be your friend. How much more special do we consider it to be that the eternal God, from his exalted position, seeks friendship with us at a great cost?");

            add_close_prayer(index, "Thank you, God, that you would send your only Son so that I might escape the punishment that I deserve. I can't imagine what love you must have for me to do that, but I want to know more about it. Please help me to understand what I have learned today, not just interlectually, but to know in my heart that I am a sinner and that you have made a way in which I can be received back by you. Keep these things in my mind until I believe them, and keep me safe until next time. Amen.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=S8q61DP_XQ4', 'Who is Jesus?');
            add_further_link(index, 'https://www.youtube.com/watch?v=EB-t4FsxS8s', 'Eye Witness');
            add_further_link(index, 'https://www.youtube.com/watch?v=cWVyCfha4LU', 'Son of God, Son of Man');
            add_further_link(index, 'https://www.youtube.com/watch?v=gXBvfY2-C2U', 'Only Begotten Son');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=zET15MB2VuI', 'Why the God man');
        }

        function create_session_5(index) {

            add_main_video(index, "WPYDcsGmoq8");
            add_video_title(index, "The Lamb of God");
            add_reading(index, "John 1:19-34");

            add_open_prayer(index, "Almighty God. I am here with you again, as I want to know more about who you are. Please help me to concentrate, understand the video, and participate seriously with the meditation questions today. Give me a desire to continue my studies in John's Gospel. Amen.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "The Enemy - 0:25");
            add_watch_topic(index, "Behold the lamb - 1:39");
            add_watch_topic(index, "Types and Shadows - 4:40");
            add_watch_topic(index, "Abraham and Isaac - 5:51");
            add_watch_topic(index, "Passover - 9:15");
            add_watch_topic(index, "The Holy Spirit - 12:35");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Pharisee: religious and political elite around the time of Jesus.");
            add_watch_term(index, "Incarnate: literally, in the flesh.");
            add_watch_term(index, "Types and Shadows: an Old Testament picture that points to Jesus Christ.");
            add_watch_term(index, "Passover: a feast to celebrate God's deliverance of his people from Egypt, foreshadowing the blood of Jesus Christ that was shed on the cross to cover the sins of his people.");
            add_watch_term(index, "Holy Spirit: the third person of God. The Father, the Son, and the Holy Spirit.");

            add_meditate_question(index, "1. Do you think you're a good person? What did Jesus have to say about those who believed that they were good?");
            add_meditate_question(index, "2. Why is it that the people who hated Jesus were religious and self-righteous instead of prostitutes and criminals?");
            add_meditate_question(index, "3. God uses types and shadows to help us enter into a greater appreciation of what he did for us. Imagine being Abraham, walking up that mountain, thinking you would have to sacrifice your only child. Unimaginable? But God knew one day he would have to sacrifice his own Son so that you could be rescued from your sin. Think about that, love.");
            add_meditate_question(index, "4. We've just shared two pictures from the Old Testament that point towards Jesus Christ. If God has gone through great pains to do this time and time again over 1,500 years, how important do you think Jesus Christ must be?");
            add_meditate_question(index, "5. Consider what other religions offer in terms of changes to outward behaviour. Now consider what Christianity offers: transformation from inside out, freedom from the power of sin, and being set free to love God from a changed heart with new desires. Is this something you desire?");

            add_close_prayer(index, "Almighty God, thank you for sending your Son as a sacrifice for sin, so that anyone who trusts in you may recieve forgiveness of sin. Thank you that this was done for us at a great cost to yoursef. I can not even image what it would be like to give my Son up to save another person, especially those that rejected you. I want to know more of this love, help me to see it.");
            add_close_prayer(index, "There is a genuine promise from God that anone who trusts in Jesus Christ receives forgiveness for sin and the transforming power of his Holy Spirit to dwell in them. If this is something you would like from God ask him to help you to make the first steps and keep studying John");
            add_close_prayer_link(index, '../../Desktop Pages/Seek/seeking_d.html', '../../Mobile Pages/Seek/seeking.html', "click here more");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/playlist?list=PLZ3iRMLYFlHsHyvMtfgOgSPU6zEnCvxUO', 'Playlist - Types and Shadows');
            add_further_link(index, 'https://www.youtube.com/watch?v=QhqBVIDmbPg', 'Abraham and Isaac');
            add_further_link(index, 'https://www.youtube.com/watch?v=tbwylmj26SU', 'Passover');
            add_further_link(index, 'https://www.youtube.com/watch?v=28HVFJttJiQ', 'The Holy Spirit');

        }

        function create_session_6(index) {

            add_main_video(index, "pw7fB6z__t8");
            add_video_title(index, "The Disciples");
            add_reading(index, "John 1:35-51");

            add_open_prayer(index, "Almighty God. As I watch this next video, I ask for your help to learn more about Jesus. Help me to believe what I learn, and help me to trust you. Amen.");
            add_watch_title(index, "Chapters");
            add_watch_topic(index, "The Twelve - 0:25");
            add_watch_topic(index, "The Scriptures - 2:10");
            add_watch_topic(index, "Qualifications - 4:21");
            add_watch_topic(index, "Messiah - 6:25");
            add_watch_topic(index, "The Sceptic - 8:10");
            add_watch_topic(index, "Son of Man - 9:43");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Martyr: someone who is killed because of what they believe, not someone who kills themselves and others because of what they believe.");
            add_watch_term(index, "Pride: to think yourself worthy of God.");
            add_watch_term(index, "Humility: to recognise we are not worthy of God's kindness but of his judgement, and to lay our lives down at his feet.");
            add_watch_term(index, "Mediator: someone who stands between a holy God and sinful men and brings reconciliation.");

            add_meditate_question(index, "1. Why would the eyewitnesses of Jesus death and resurrection, who before Jesus resurrection ran away as Jesus was being arrested, suddenly claim to have seen Jesus resurrected when they gained nothing from it other than imprisonment, beatings, and horrible deaths, unless they had personally seen Jesus raised?");
            add_meditate_question(index, "2. If the Bible were historically inaccurate or logically inconsistent, it would not have stood unscathed by interlectual scrutiny for the last two millenia. They may not believe it or like what it says, but there is no evidence that the Bible is untrue. Does this encourage you to believe the Bible?");
            add_meditate_question(index, "3. Does it encourage you to come to Jesus because he loves those whom the world rejects?");
            add_meditate_question(index, "4. Are you proud? Do you consider yourself worthy of God? Does it seem wrong to you that God sees no one worthy of Him and that He comes to those who are not worthy? Are you willing to humble yourself and bow the knee?");
            add_meditate_question(index, "5. Even if you are sceptical, are you willing to come and see Jesus through the testimony of millions of Christians who have had their lives transformed? Not joined a religion that only transforms our outward behaviour but a supernatural power of God transforming from the inside?");
            add_meditate_question(index, "6. To paraphrase C.S. Lewis, ‘If I find in myself a desire for a monarchy without equal or end, like and yet unlike every earthly dynasty, is it unreasonable to assume I was made to be a subject of such a kingdom?’, we want to be in a world and a country where justice reigns and our leaders are trustworthy and rule us kindly; do you think God gave us this idea because one day he will be that king?");

            add_close_prayer(index, "Thank you, God, that you do not see the world the way we do. You are not impressed by powerful and wealthy people. You seek the lowly, hurt, and down trodden and make something glorious with their lives. Help me to humble myself before you and to submit myself to your kingly rule over my life. Amen.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=5jqzAjI-5Kc', 'Death of Apostles');
            add_further_link(index, 'https://www.youtube.com/watch?v=VIfI0QVlolE', 'Can we trust the Gospels');
            add_further_link(index, 'https://www.youtube.com/watch?v=WF9QhrH9cI4', 'Is the Bible reliable');
            add_further_link(index, 'https://www.youtube.com/watch?v=gjhbhqrbAS8', 'I serve a King');
            add_further_link(index, 'https://www.youtube.com/watch?v=E8jY6wJ0gwQ', 'The cost of not following');
        }

        function create_session_7(index) {
            add_main_video(index, "k1PNqeCX3-A");
            add_video_title(index, "First Miracle");
            add_reading(index, "John 2:1-12");

            add_open_prayer(index, "Almighty God, as I move into chapter two, I want to thank you for all you have taught me in chapter one. Help me to continue digesting all that I have learned and open my eyes to see more of your truth in this next chapter. Amen.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Miracles - 0:25");
            add_watch_topic(index, "Signs - 1:32");
            add_watch_topic(index, "Authority - 3:35");
            add_watch_topic(index, "Interpretation - 6:47");
            add_watch_topic(index, "Character of Christ - 9:41");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Signs - miracles of Jesus that pointed to who he said he was.");

            add_meditate_question(index, "1. Why do you think people reject the miracles Jesus performed? Do they have good reason to do so, unless they first deny the existence of God?");
            add_meditate_question(index, "2. Do you think God would have allowed Jesus to perform miracles if he was lying about who he was?");
            add_meditate_question(index, "3. As it stands, what is your relationship with Jesus? A righteous and saving relationship with Jesus is our complete surrender to him.");
            add_meditate_question(index, "4. Does Christianity seem boring, stuffy, and dull to you? It is likely that you don't know Jesus as your saviour yet.");
            add_meditate_question(index, "5. If you feel in your heart that this world is not right, you would be right to feel that, but do you believe that there is a world coming that is perfect?");

            add_close_prayer(index, "Thank you, God, for Jesus Christ and the love that he has for men and women. I am sorry that my view of him is weak and small. Help me to see how wonderful he is as I continue this study. Give me a heart to love him and the ability to surrender everything to him. Thank you that there is a new world coming where all that is broken in this world will be gone. Help me to trust in Jesus so that I will be there with him. Amen");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=y3VSIWHZtOI', 'A case for miracles');
            add_further_link(index, 'https://www.youtube.com/watch?v=jpvfmjRUJl0', 'Why so few miracles today?');
            add_further_link(index, 'https://www.youtube.com/watch?v=5JQOBMi4QS8', 'It will cost you everything');
            add_further_link(index, 'https://www.youtube.com/watch?v=cRmWSB1c6L8', 'How to read the Bible');
            add_further_link(index, 'https://www.youtube.com/watch?v=5cC-1rkVvQA', 'Difficult Bible passages');
            add_further_link(index, 'https://www.youtube.com/watch?v=B4mOyNIF5MQ', 'Can I trust my interpretation?');
            add_further_link(index, 'https://www.youtube.com/watch?v=UEd0nUAjwy4', 'The new creation');

        }

        function create_session_8(index) {
            add_main_video(index, "8DCLvnvVnGY");
            add_video_title(index, "Cleansing the Temple");
            add_reading(index, "John 2:13-25");

            add_open_prayer(index, "Alimighty God, please give me a clear mind and heart to receive the truth today. Help me not to rely on my own understanding of what is true and false, right and wrong, and give me a right-thinking mind and a right-feeling heart, according to your will. Amen.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "The Temple - 0:25");
            add_watch_topic(index, "Wages of Sin - 3:02");
            add_watch_topic(index, "Salvation for All - 4:57");
            add_watch_topic(index, "Righteous Anger - 6:07");
            add_watch_topic(index, "New Temple - 9:15");
            add_watch_topic(index, "Deceiving Heart - 12:07");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Mercy Seat: It is a seat that sits on top of the Ark of the Covenant, which represents the place where God would receive the sacrifices for sin and administer forgiveness.");
            add_watch_term(index, "Temple: The centre of Jewish worship, it represented the presence of God amongst his people.");
            add_watch_term(index, "Holiness: more than just righteousness or goodness; it is to be set apart and made fit for something or someone.");
            add_watch_term(index, "Penal Substitution: The view that Jesus Christ was punished in our place for our sins and through which God's wrath againast us was taken by Christ and we thereby escape it.");

            add_meditate_question(index, "1. How amazing is it that the infinite God desires to have a relationship with us, his creatures? God desires to be in that relationship with you; how does that make you feel?");
            add_meditate_question(index, "2. How terrible must our sins be if it took the death of God's own son to remove our guilt? What love must God have for us that he would be willing to do that so he could draw near to us?");
            add_meditate_question(index, "3. Salvation is not about what we have or do but about what God has done through his son, Jesus Christ. What is holding you back from coming to him?");
            add_meditate_question(index, "4. God is angry with sin and with those who continue in their sin. What do you think about this?");
            add_meditate_question(index, "5. If God is just, he must administer perfect justice and therefore punish sin. If we refuse to accept the substitution of Jesus Christ on our behalf, how can we escape God's wrath?");
            add_meditate_question(index, "6. What must God the Father have gone through to pour out his wrath on his son? How much must the Father and the Son love us?");
            add_meditate_question(index, "7. What did the temple represent? How much better is Jesus than the temple?");
            add_meditate_question(index, "8. If our hearts can deceive us so that we don't even know we are deceived, how can we know what is true? If God could give you a new heart that knows the truth and loves him, would you take it?");

            add_close_prayer(index, "Almighty God, thank you for sending your son to be a substitute for my sin. Help me to see just how much it cost you to do so and how much you must love me to have done this for me. If my heart has been deceived, please help me to know the truth. Amen.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=_OsJoVZIILs', 'Why was the curtain torn');
            add_further_link(index, 'https://www.youtube.com/watch?v=9Ty4TVoSts4', 'Blood sacrifices');
            add_further_link(index, 'https://www.youtube.com/watch?v=LLsWFKZo5Nw&t', 'Penal Substitution');
            add_further_link(index, 'https://www.youtube.com/watch?v=QZjQe8QkV7w', 'How the cross works');
            add_further_link(index, 'https://www.youtube.com/watch?v=la0SkKC091s', 'Objections to Penal Substitution');
            add_further_link(index, 'https://www.youtube.com/watch?v=K3gNWO-Au1g', 'Jesus is the new temple');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=aaTotHAYGNg', 'Curtain Torn');
            add_further_link(index, 'https://www.youtube.com/watch?v=Q_rEZWjIEQk', 'Christ our substitute');
        }

        function create_session_9(index) {
            add_main_video(index, "YyK4dtn5jHE");
            add_video_title(index, "You must be born again");
            add_reading(index, "John 3:1-15");

            add_open_prayer(index, "Almighty God, I come again to learn from your word. Please give me the spiritual insight that I need to understand it, and not just understand it, but to have my life changed and transformed by your Holy Spirit. Amen.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "The big question - 0:25");
            add_watch_topic(index, "Seek and Find - 1:39");
            add_watch_topic(index, "Supernatural Book - 3:27");
            add_watch_topic(index, "Born Again - 6:52");
            add_watch_topic(index, "What can I do? - 8:51");
            add_watch_topic(index, "The Serpent - 11:06");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Supernatural: some force or being that exists outside of the natural universe and is not subject to the laws of nature.");
            add_watch_term(index, "Means of salvation: those natural processes which God uses to impart spiritual life into a human being");

            add_meditate_question(index, "1. What questions are most important to you today? Will they matter on your deathbed?");
            add_meditate_question(index, "2. Do you find Jesus Christ compelling? Why? Would you be willing to come to Jesus even if I meant being an outcast from friends and family?");
            add_meditate_question(index, "3. Why would God give us a book that we need his help to understand? Why do men and women want to be self-reliant?");
            add_meditate_question(index, "4. Do you feel the effects of a spiritual birth in your life? Based on what has been taught, what would that look like? Do you want it?");
            add_meditate_question(index, "5. What are the means that God uses to save people?");
            add_meditate_question(index, "6. Does it comfort you to know that everyone who asks will receive, and everyone who seeks will find God and his salvation? What does it encourage you to do?");
            add_meditate_question(index, "7. Jesus, who never sinned, became sin for us so that we might receive forgiveness for our sins. What is the right response to such a kind and loving act?");

            add_close_prayer(index, "Almighty God, thank you for everything you have done to make a way of salvation open to me. Please help me to continue to ask, seek, and knock until you do that work that only you can do so that I might be born again. Thank you. Amen");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=Tye19ZjLnHk&t=279s', 'God Speaks!');
            add_further_link(index, 'https://www.youtube.com/watch?v=0lvGW5tw-wA', 'Find gold in the Bible');
            add_further_link(index, 'https://www.youtube.com/watch?v=9nlvj9nNVCA', 'Am I born again?');
            add_further_link(index, 'https://www.youtube.com/watch?v=YHZaoOP-DuI', 'Am i saved?');
            add_further_link(index, 'https://www.youtube.com/watch?v=Q5aFfp4-pfA', 'Serpent lifted up');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=UGttCRpA56E', 'You must be born again');
            add_further_link(index, 'https://www.youtube.com/watch?v=5KJPjpVI7xs', 'Serpent lifted up');
        }

        function create_session_10(index) {
            add_main_video(index, "RhgRgOnyIzE");
            add_video_title(index, "God so loved the world");
            add_reading(index, "John 3:16-21");

            add_open_prayer(index, "Almighty God, Thank you for what I have learned so far. Please continue to make yourself known to me and grant me the heart to love you in the same way that you love me. Amen.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "God's Love - 0:25");
            add_watch_topic(index, "The Son - 1:40");
            add_watch_topic(index, "Salvation or Condemnation? - 5:38");
            add_watch_topic(index, "Condemned already - 7:12");
            add_watch_topic(index, "Hope in Christ - 9:55");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Just: Someone who always gives a law breaks their correct sentence.");

            add_meditate_question(index, "1. What can you understand about the love of God towards you from knowing that he sent his son that you might be saved?");
            add_meditate_question(index, "2. Do you feel that you deserve God's condemnation? Would it be fair for God to punish you?");
            add_meditate_question(index, "3. What does it say about God's character that he would rather save men and women than condemn them? Especially when he took the condemnation himself?");
            add_meditate_question(index, "4. If we refuse the salvation that has been purchased, what else can be left but the condemnation we deserve?");
            add_meditate_question(index, "5. Is it a good thing for a judge to let a vile criminal escape justice? Should we not expect God to be just?");
            add_meditate_question(index, "6. Does it concern you that if we refuse Jesus, God gives us over to the power of our sin so that it is hard to leave it and be saved? How dangerous is sin?");

            add_close_prayer(index, "Almighty God, thank you that you loved the world so much that you gave what was most precious to you. I doubt I could give the person I loved most in this world to save a friend, nevermind my enemy. Help me to see the beauty of what you have done for me, and help me to love you back. Amen.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=QEXsi0uzhjI', 'The Son of God');
            add_further_link(index, 'https://www.youtube.com/watch?v=djdEsZzEuRk', 'God sent his Son Part 1');
            add_further_link(index, 'https://www.youtube.com/watch?v=uRsRl0vGKhI', 'God sent his Son Part 2');
            add_further_link(index, 'https://www.youtube.com/watch?v=vU2xTTUPdlw', 'Justice of God');
            add_further_link(index, 'https://www.youtube.com/watch?v=GHpYeERpZf8', 'Just and the justifier');
            add_further_link(index, 'https://www.youtube.com/watch?v=IsMRIHWqQVw', 'God the just');
            add_further_link(index, 'https://www.youtube.com/watch?v=NWaLb_-MOxI', 'Light of the World');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=rhLr0gaASns', 'God so love the world');
            add_further_link(index, 'https://www.youtube.com/watch?v=5QqMQNPy2LU', 'Death and Hell');

        }

        function create_session_11(index) {
            add_main_video(index, "MjPgEQFP_HA");
            add_video_title(index, "Supremecy of Jesus Christ");
            add_reading(index, "John 3:22-36");

            add_open_prayer(index, "We would encourage you to continue to pray what is on your heart. Remember, God wants honesty, so our prayer needs to be real. Remember that you don't have to use special words or terms; simply speak to God as you would speak to someone else you respect. <br> In this session, we will look again at how unique Jesus is, so this could be something you might ask him to reveal to you.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Voice in the wilderness - 0:25");
            add_watch_topic(index, "Purpose and Reason - 2:10");
            add_watch_topic(index, "The New Kingdom - 4:27");
            add_watch_topic(index, "Wedding Banquet - 7:19");
            add_watch_topic(index, "Trust and Obey - 9:08");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Baptism: a ritual where a person is submerged in water, which has spiritual significance.");
            add_watch_term(index, "Christ: means the annointed one, speaking of Jesus, God's own son in human flesh.");

            add_meditate_question(index, "1. Do you instinctively feel that your life has a purpose? Why do we try to find purpose for our lives in who we are and what we do?");
            add_meditate_question(index, "2. Have you thought that you might be created for a purpose and if so what would that purpose be?");
            add_meditate_question(index, "3. Why did the greatest of the prophets in the Bible say he was not worthy to untie Jesus's sandels?");
            add_meditate_question(index, "4. How wrong would it be for the best man to steal the show at a wedding? How much more is it for a created being to promote themselves instead of their creator, for whom they were made?");
            add_meditate_question(index, "5. If it is important to listen to God's word through the prophets, how much more important should we listen to his son?");
            add_meditate_question(index, "6. What does it mean to trust Jesus?");

            add_close_prayer(index, "A good way to end in prayer is to thank God and ask him to help you understand and apply what you have learned<br><br>It would be good to thank God for not only sending prophets but actually sending his son and that he might help you to believe and be saved");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=s2XZv8LRHzc', 'John the Baptist');
            add_further_link(index, 'https://www.youtube.com/watch?v=PLMIg1It0QQ', 'Enjoying God');
            add_further_link(index, 'https://www.youtube.com/watch?v=AvATLgcM9gA', 'Enjoying and Glorfiying');
            add_further_link(index, 'https://www.youtube.com/watch?v=pMzqA4XNxtw', 'Evolution Problems');
            add_further_link(index, 'https://www.youtube.com/watch?v=VrIvwPConv0', 'Problems with Atheism');
            add_further_link(index, 'https://www.youtube.com/watch?v=ZUS9LoalUu4', 'Freedom from the Self-Focused Life');
            add_further_link(index, 'https://www.youtube.com/watch?v=xuXO82T7Kpo', 'What is faith?');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=eW7qqn8D4pE', 'The Glory of God Through Man');
            add_further_link(index, 'https://www.youtube.com/watch?v=XMKstKGPmjA', 'Do you want to hear God speak?');
        }

        function create_session_12(index) {
            add_main_video(index, "hzMvaKdblxg");
            add_video_title(index, "Women at the Well part 1");
            add_reading(index, "John 4:1-45");

            add_open_prayer(index, "As you learn to pray, it is always good to start our prayers by acknowledging who God is. You have learned a fair bit about this over the last eleven sessions. Why don't you start today by acknowledging who God is and asking him to reveal more of himself?<br>In this session, we are going to look at the kindness of Jesus and how he can sympathise with our weaknesses. Also, we will start to look at what true worship is.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Meeting at the well - 0:25");
            add_watch_topic(index, "Biblical Accuracy - 2:28");
            add_watch_topic(index, "Personal Message - 3:55");
            add_watch_topic(index, "Living Water - 8:03");
            add_watch_topic(index, "True worship - 11:29");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Holy Spirit: third person of the Godhead, God is one but subsists in three distinct person, Father, Son (Jesus) and Holy Spirit.");
            add_watch_term(index, "Living Water: the gift of the Holy Spirit.");
            add_watch_term(index, "Born Again: God granting Spiritual life and giving new desires and longings.");

            add_meditate_question(index, "1. Why is it that the Bible is archaeologically and historically accurate where other religious texts aren't?");
            add_meditate_question(index, "2. God doesn't look at people in the same way the world does. He's not impressed with the rich and powerful but seeks out the lowly and downtrodden. How does this make you feel?");
            add_meditate_question(index, "3. As Jesus became a man and suffered in the same way we do, do you feel like he understands your trials and suffering? Does this encourage you to come to him?");
            add_meditate_question(index, "4. Think about all the gifts that God gives those who come to his Son: escape from judgement, eternal life, joys of heaven, forgiveness of sins, peace with God, adoption into his family, and many more. Could there be a better gift than God coming and living within us as a friend, helper, encourager, guide, and sustainer? Do you not desire this gift? Is it worth keeping hold of your sin and missing out on this gift?");
            add_meditate_question(index, "5. Do you feel that something is missing—that peace and satisfaction that the world cannot grant? Do you believe that this can be found in Jesus Christ?");
            add_meditate_question(index, "6. Do you think you're beyond God's salvation? What does this account teach us about this?");
            add_meditate_question(index, "7. Do you think that religion is just going through religious duties? If this seems pointless, you would be right.");
            add_meditate_question(index, "8. A relationship based on just doing things for each other is a shallow one; a relationship should be based on love for the other person. How much more should this apply to our relationship with God?");

            add_close_prayer(index, "If we truly get to grips with the kindness of God towards us and his ability to truly understand our problems from the perspective of one who has suffered along with us, it will change our lives. Ask God to reveal this more clearly, and thank him for what he has done.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/@ExpeditionBible', 'Biblical Historicity');
            add_further_link(index, 'https://www.youtube.com/watch?v=Vq2KAlCR14Q', 'God providence');
            add_further_link(index, 'https://www.youtube.com/watch?v=tnu7mCsZ8Kw', 'God Ordains Whatsoever Comes to Pass');
            add_further_link(index, 'https://www.youtube.com/watch?v=24r4OwDIW2Y', 'Does God Control All Things');
            add_further_link(index, 'https://www.youtube.com/watch?v=M2VJelWl_Fs', 'God Can Sympathize');
            add_further_link(index, 'https://www.youtube.com/watch?v=Mc4B7dS9a88', 'Helps us in our weakness');
            add_further_link(index, 'https://www.youtube.com/watch?v=RCPozrJSBwg', 'Want the Spirit?');
            add_further_link(index, 'https://www.youtube.com/watch?v=J2sd7RrpccQ', 'He chooses the weak');
            add_further_link(index, 'https://www.youtube.com/watch?v=OaDTHqPuwb8', 'Worship in Spirit and truth');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=kDxYyXKUUv0', 'Who is the Holy Spirit');
            add_further_link(index, 'https://www.youtube.com/watch?v=Dy8ZEA4TGbk', 'Worship in Spirit and truth');
        }

        function create_session_13(index) {
            add_main_video(index, "6UwZiU8ySWQ");
            add_video_title(index, "Women at the Well part 2");
            add_reading(index, "John 4:1-45");

            add_open_prayer(index, "Start by acknowledging God's goodness and thanking him for what he has already done. Then ask him for help understanding what you are about to learn. <br> In this session, we are going to look at the extent of the kingdom, the dangers of sin, and the task that God has for your life.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Expectancy- 0:25");
            add_watch_topic(index, "The King - 2:33");
            add_watch_topic(index, "The Prophet - 4:54");
            add_watch_topic(index, "The Priest - 7:34");
            add_watch_topic(index, "Harvest - 9:59");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Messiah: the anointed one, the one who was promised to come and save God's people.");

            add_meditate_question(index, "1. Does it seem to you that the world is in a mess? why do you think that is?");
            add_meditate_question(index, "2. What kingdom do you belong to?");
            add_meditate_question(index, "3. Why does God allow evil?");
            add_meditate_question(index, "4. Why did God command animal sacrifices when they could not take away sin? What or who was it pointing to?");
            add_meditate_question(index, "5. God doesn't just want to save you; he wants to use you to save others. Would this not be the greatest thing you could give your life to?");

            add_close_prayer(index, "Ask God to help you see the joy of a relationship with him. Ask him to help you see the dangers of sin and the cure that Jesus purchased on the cross. If you desire it, ask him to grant you the cure and the ability to trust in him. Finish by thanking him for making salvation possible.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=TzPsa35Uhn4', 'Is Jesus the messiah');
            add_further_link(index, 'https://www.youtube.com/watch?v=O11Br4lr3Qw', 'The Mystery of the Messiah');
            add_further_link(index, 'https://www.youtube.com/watch?v=EQJlGFBXyx8', 'Salvation for all');
            add_further_link(index, 'https://www.youtube.com/watch?v=UTRm1go2Qw4', 'Why does God allow evil?');
            add_further_link(index, 'https://www.youtube.com/watch?v=OexKmF_q5ZE', 'Jesus as a Prophet, Priest, and King');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=DgTTLDuL9TY', 'Prophet, Priest, and King');
            add_further_link(index, 'https://www.youtube.com/watch?v=OEeiFIRrNXg', 'Kingdoms of Darkness and Light');
            add_further_link(index, 'https://www.youtube.com/watch?v=g1Xe_aS_WlU', 'The Joy of Evangelism');
        }

        function create_session_14(index) {
            add_main_video(index, "co4S1yguyqU");
            add_video_title(index, "Second Sign");
            add_reading(index, "John 4:46-54");

            add_open_prayer(index, "Again, start by acknowledging God's goodness and thanking him for what he has already done. Then ask him for help understanding what you are about to learn. <br> In this session, we are going to look at the proper way of interpreting difficult bible passages, God being in control, and Jesus power over death.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Compassion? - 0:25");
            add_watch_topic(index, "Interpretation - 1:56");
            add_watch_topic(index, "On his throne - 4:13");
            add_watch_topic(index, "Priorities - 6:23");
            add_watch_topic(index, "Exemplary belief - 9:14");
            add_watch_topic(index, "Death of Death - 10:57");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Hermeneutics:  the theory and methodology of interpretation");

            add_meditate_question(index, "1. What should we do if we come across difficult biblical passages?");
            add_meditate_question(index, "2. Is it more likely that we or God are to blame when we come across things in scripture that we disagree with?");
            add_meditate_question(index, "3. What is more important than the death of a child? What about where a person will spend eternity?");
            add_meditate_question(index, "4. How does it make you feel that God isn't running around heaven trying to solve one problem after another, but has everything under control?");
            add_meditate_question(index, "5. God sits on his throne, never flustered or surprised, and everything he plans will come to fruition. Could you trust such a God with your life?");
            add_meditate_question(index, "6. Without witnessing Jesus' miracles firsthand, can you trust his word when he says, 'All who come to me will be saved'?");
            add_meditate_question(index, "7. Is there something in your life that you believe is too difficult for Jesus? Is this going to put you off approaching him? Has this story changed your mind?");

            add_close_prayer(index, "Ask God to help you correctly interpret scripture, especially when the passage appears difficult to understand. Ask him to show you how powerful he is and how he has everything under control. Ask him to help you trust him.Ask him to remove anything in your life that prevents you from trusting in him and receiving salvation. ");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=-Wvt8LTAdaw', 'Basic heurmenutics');
            add_further_link(index, 'https://www.thegospelcoalition.org/essay/interpreting-scripture-a-general-introduction/', 'Aritcle Bible Interpretation');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=L2_4TWZBc54', 'How Should We Interpret the Bible?');
            add_further_link(index, 'https://www.youtube.com/watch?v=9e8_CClvTXY', 'Interpreting the Bible');
            add_further_link(index, 'https://www.youtube.com/watch?v=y8xBngE-vbY', 'Our Sovereign God');
            add_further_link(index, 'https://www.youtube.com/watch?v=VygpRDmesJA', 'Christ is Sufficient for All Your Crises');
        }

        function create_session_15(index) {
            add_main_video(index, "k-W-qHwLdDo");
            add_video_title(index, "The ungrateful beggar");
            add_reading(index, "John 5:1-18");

            add_open_prayer(index, "Continue to thank God for what he has and is doing in your life, particularly in regards to your relationship with him. Ask him for help understanding what you are about to learn. <br> In this session, we will see Jesus's compassion, learn about the Sabbath, see how false religion keeps us away from God, and receive a warning against rejection of Jesus and ingratitude.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Pool of Bethesda - 0:25");
            add_watch_topic(index, "Singled out - 2:11");
            add_watch_topic(index, "The Sabbath - 4:29");
            add_watch_topic(index, "Self Righteousness - 6:43");
            add_watch_topic(index, "Ingratitude - 11:15");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Sabbath: instituted by God as a day of rest for his people");

            add_meditate_question(index, "1. Jesus suffered just like us, so he might be a better friend and comforter in your hour of need. Do you find comfort in this?");
            add_meditate_question(index, "2. Do you really feel the destructive power of sin? Do you think you can solve the problem yourself, or is it not a problem at all?");
            add_meditate_question(index, "3. Do you believe that by watching this video, God has chosen you to hear the good news of His redeeming love? Will you not approach him on that basis?");
            add_meditate_question(index, "4. Is it not gracious of God to give us rest from our physical labours? How much more significant is it that God, through his Son, has given us rest from our spiritual attempts to restore our relationship with him? ");
            add_meditate_question(index, "5. Why do people use self righteousness to make peace with God, when Jesus Christ has already done all that necessary?");
            add_meditate_question(index, "6. How thankful are we to God? Do we reflect on everything he has accomplished and give him the praise and thanks he deserves? He gives us everything good in life and has made it possible for us to escape death and hell. ");
            add_meditate_question(index, "7. What kind of ingratitude is demonstrated when we reject God's Son, who paid a terrible price to save us? ");
            add_meditate_question(index, "8. Why did God warn the man? What was the consequence of not heeding this warning? Will there be consequences for us if we ignore God's warnings?");

            add_close_prayer(index, "Thank God for his compassion and for choosing you to hear his offer of salvation. Ask that he keep you from false religion and self-righteousness. Ask him to help you take his warning seriously and to give you a grateful and thankful heart.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=V4uAEDPztmk', 'Compassion of Jesus');
            add_further_link(index, 'https://www.youtube.com/watch?v=wj69iufhzhw', "Sabbath explained");
            add_further_link(index, 'https://www.youtube.com/watch?v=3-8bODKmo_E', "Goal of creation");
            add_further_link(index, 'https://www.youtube.com/watch?v=dZEX3Jsg1sY', 'Saved From Self Righteousness');
            add_further_link(index, 'https://www.youtube.com/watch?v=1FIGuLp8L-s', 'All of us are ungrateful');
            add_further_link(index, 'https://www.youtube.com/watch?v=U5HCcgoGUw4', 'What does the Bible say about ingratitude');
            add_further_link(index, 'https://www.youtube.com/watch?v=FmaYSxu1oVE', "Do not scoff at God's warning");
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=WVpTf2HBz1A', 'Understanding the Sabbath');
            add_further_link(index, 'https://www.youtube.com/watch?v=5YYVAdVpWvc', 'The Inescapable Corruption of Sin');
            add_further_link(index, 'https://www.youtube.com/watch?v=14-kR4TvyLs', 'Damning power of false religion');
            add_further_link(index, 'https://www.youtube.com/watch?v=Aq674KVVhyg', "God's Electing Love");
        }

        function create_session_16(index) {
            add_main_video(index, "MXrzYcdUSME");
            add_video_title(index, "Son of the Father");
            add_reading(index, "John 5:1-29");

            add_open_prayer(index, "It would be well to thank God you are still here and watching these videos. If you have come to know his love and kindness over these sessions, now would be a good time to thank him again for this. <br> In this session, we will look at Jesus claim to be God and why this is important. Also, we will look at the resurrection of the dead and the purpose for which you were created.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Son of the Father - 0:25");
            add_watch_topic(index, "One will and honour - 1:49");
            add_watch_topic(index, "Undeniable Claim - 4:16");
            add_watch_topic(index, "Spiritual life - 5:43");
            add_watch_topic(index, "Restoration - 7:35");
            add_watch_topic(index, "The Fathers love - 10:04");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Blasphemy: making a claim that you are God when your just a man");

            add_meditate_question(index, "1. If the people Jesus spoke to in his day knew he was claiming to be God, what evidence do we have today to suggest that he wasn't? ");
            add_meditate_question(index, "2. Jesus claimed to be God, which is undeniable. Was he a liar who falsely claimed to be God, a madman who believed he was God but wasn't, or was he telling the truth and was God?");
            add_meditate_question(index, "3. If you believe Jesus was who he claimed to be, then everything else he said must be true. What will you do about his claim that, unless you come to him, you will perish in Hell?");
            add_meditate_question(index, "4. There will be a great resurrection of all who have ever lived, some to eternal damnation and some to eternal life. Life and death are before you today; which will you choose?");
            add_meditate_question(index, "5. It is difficult for us to accept that we exist for the benefit of another rather than for ourselves. Our goal is not ourselves, but the glory of Jesus Christ. Many people can't bear it and would rather go to Hell than live on that basis, but even there, they will exist solely for his glory. How about you?");

            add_close_prayer(index, "Thank God for life and what he has done to rescue us from hell. Thank him for the new resurrection life that awaits those who trust in him. If you've still not come to him and trusted him for salvation, ask him to help you do that.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=aTToBMda3VE', 'Understanding the Trinity');
            add_further_link(index, 'https://www.youtube.com/playlist?list=PLxaDcwyjYomyL3-dlgZ1qqjeo7vJaKBT7', 'Playlist - Indepth look at the Trinity');
            add_further_link(index, 'https://www.youtube.com/watch?v=hklLnO47APs', 'Liar, Lunatic or Lord');
            add_further_link(index, 'https://www.youtube.com/watch?v=Ai4AHSsdNp0', 'The Hope of the Resurrection');
            add_further_link(index, 'https://www.youtube.com/watch?v=gs5VzPK8rw0', 'Heaven and the New Earth');
            add_further_link(index, 'https://www.youtube.com/watch?v=GCXgMpy_WKc', 'Why God Created Us');
            add_further_link(index, 'https://www.youtube.com/watch?v=S-LRBZKGhe0', 'What Is God’s Glory?');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=wpTpc8H0XHw', 'Startling Claim');
            add_further_link(index, 'https://www.youtube.com/watch?v=Sq98kwep_a4', 'Liar, Lunatic, or Lord?');
            add_further_link(index, 'https://www.youtube.com/watch?v=QxKRH-9IRCg', 'The Truth About Death');
            add_further_link(index, 'https://www.youtube.com/watch?v=Bmr2j-H0O4M', 'From Death to Life');
        }

        function create_session_17(index) {
            add_main_video(index, "NYQFTvxHAM8");
            add_video_title(index, "Fourfold witness");
            add_reading(index, "John 5:30-47");

            add_open_prayer(index, "In this session, we'll look at more evidence that Jesus is who he claims. Ask God for an open mind so that you can evaluate the evidence on its own merits rather than rejecting it because of preconceived notions about who Jesus is. ");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Self attestation - 0:25");
            add_watch_topic(index, "John the Baptist - 2:26");
            add_watch_topic(index, "Miracles - 5:09");
            add_watch_topic(index, "The Scripture - 8:15");
            add_watch_topic(index, "Jesus not Moses - 10:18");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Scripture: Holy writings, The Bible.");

            add_meditate_question(index, "1. Why do you believe God gave us so much evidence to support Jesus' claim to be God?");
            add_meditate_question(index, "2. Why are Jesus' claims to be God superior to those made by others?");
            add_meditate_question(index, "3. How much worse would it be to reject Jesus with so much evidence compared to those who had less?");
            add_meditate_question(index, "4. Do you think people reject Jesus based on preconceived notions or evidence? How about you?");
            add_meditate_question(index, "5. Why didn't even Jesus' critics deny his miracles?");
            add_meditate_question(index, "6. If Jesus was a liar, why would God use powerful miracles to authenticate his ministry?");
            add_meditate_question(index, "7. Have you ever read the Bible to find Jesus Christ? What is preventing you from starting today?");
            add_meditate_question(index, "8. Are you willing to have God even if it means giving up everything else?");

            add_close_prayer(index, "Thank God for all of the evidence he has provided for us to evaluate Jesus' claims, and if you haven't come to Jesus yet, ask God to show you what is keeping you from him. Request that he remove any obstacles that are preventing you from connecting with him. ");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=y3VSIWHZtOI', 'The Case for Miracles');
            add_further_link(index, 'https://www.youtube.com/watch?v=ev4FoslmUj8', 'Are Miracles Possible?');
            add_further_link(index, 'https://www.youtube.com/watch?v=WWlpQauXiTU&list=PLZ3iRMLYFlHsHyvMtfgOgSPU6zEnCvxUO', 'Playlist - Jesus in Old Testament');
            add_further_link(index, 'https://www.youtube.com/watch?v=qBviSLOhp1w', 'The will of the Father');
            add_further_link(index, 'https://www.youtube.com/watch?v=BCX3u2mz5-c', '4 Proofs Jesus is God');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=iKU3ZcTc38s', 'Deity of Christ, P1');
            add_further_link(index, 'https://www.youtube.com/watch?v=IjhS5h0dTgw', 'Deity of Christ, P2');
            add_further_link(index, 'https://www.youtube.com/watch?v=zwgpAmMezYI', 'Ministry of John Baptist');
        }

        function create_session_18(index) {
            add_main_video(index, "0rdvuNL4a2I");
            add_video_title(index, "The God Man");
            add_reading(index, "John 6:1-21");

            add_open_prayer(index, "In this session, we will see some more miracles that Jesus performed, pointing to who he is. Ask God to help you see who Jesus is and what his miracles say about him. Ask him to give you an open mind and to think beyond the rationalism and scepticism in today's world.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Fully God - 0:25");
            add_watch_topic(index, "Implausible denial - 2:29");
            add_watch_topic(index, "Crown Him - 4:54");
            add_watch_topic(index, "Water walker - 6:31");
            add_watch_topic(index, "Fear now - 8:49");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Eternally begotten: the reationship of God the Son to God the Father");
            add_watch_term(index, "Precede: The relationship between God the Spiriit and the Father and the Son");

            add_meditate_question(index, "1. Does the fact that God, in his fullness, is beyond our understanding make you more or less likely to trust in him? Why?");
            add_meditate_question(index, "2. Do you think it is possible for an all-powerful God to dwell in a human being? Why?");
            add_meditate_question(index, "3. Do you think that the God of the Bible is the product of the human imagination? Why?");
            add_meditate_question(index, "4. Does the mystery of God cause you to seek him more?");
            add_meditate_question(index, "5. Does an easily comprehensible God make it more or less likely to be the true God?");
            add_meditate_question(index, "6. Why do you think people deny Jesus's miracles?");
            add_meditate_question(index, "7. Knowing Jesus is the most wonderful experience a human being can have, what would you be willing to give up for it?");
            add_meditate_question(index, "8. Do you fear God? Why? Should you fear God?");

            add_close_prayer(index, "Thank God that he became a man and used his power to save and rescue lost sinners. Ask God to give you a godly fear that will cause you to run to him for safety. Ask God to give you a heart that is willing to pay whatever cost to get Jesus.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=wX7Eb-llxbE&t=835s', 'That Christ Was ‘Begotten, Not Made’?');
            add_further_link(index, 'https://www.youtube.com/watch?v=bsT6D-i6C_s', 'The Mystery of the Incarnation');
            add_further_link(index, 'https://www.youtube.com/watch?v=xkBbAXXDZEo', 'The Two Natures of Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=kUTp7jwk-2M', "What about those who don't believe in miracles?");
            add_further_link(index, 'https://www.youtube.com/watch?v=lE6sDPPQ7WA&list=PLC900F8EEB62AE426', "Miracles: Keener's Reflections");
            add_further_link(index, 'https://www.youtube.com/watch?v=1Bjh3MKFv8s', 'How Much Is Jesus Really Worth to You?');
            add_further_link(index, 'https://www.youtube.com/watch?v=m8Qby8TKLME', 'How Do You Fear God?');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=7ilEyczPr4A', 'The Second Coming: Wrath and Rescue');
        }

        function create_session_19(index) {
            add_main_video(index, "7-HUfiPkYiM");
            add_video_title(index, "The bread of life");
            add_reading(index, "John 6:16-59");

            add_open_prayer(index, "In this session, we will see the primary purpose in Jesus feeding the five thousand and that spiritual nourishment is more important than physically. Your greatest need is not your wants and needs in this life but the one to come. Ask God to change your perspective and to see what is of upmost importance.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Wrong motives - 0:25");
            add_watch_topic(index, "Time and eternity - 1:54");
            add_watch_topic(index, "Not by works - 3:43");
            add_watch_topic(index, "Spiritual food - 5:14");
            add_watch_topic(index, "Fathers work - 8:05");
            add_watch_topic(index, "Bread of life - 10:32");

            add_meditate_question(index, "1. What is your main priority in life? Is it a natural concern, something that matters only for this life, or an eternal concern?");
            add_meditate_question(index, "2. If God could grant you one thing, what would it be?");
            add_meditate_question(index, "3. How much of your time is spent working for things in this world, and how much time is spent working for those things in the next?");
            add_meditate_question(index, "4. Why do people think so much about this life that lasts only a few decades and think very little about the next life that lasts forever?");
            add_meditate_question(index, "5. Why do most religions have a work-based salvation, i.e., you have to do something to earn salvation? What does Jesus say?");
            add_meditate_question(index, "6. What did Jesus mean when he said, 'I am the bread of life'?");
            add_meditate_question(index, "7. Are you spiritually hungry? If you're unsure, will you not ask God to show you?");
            add_meditate_question(index, "8. If you were hungry and someone offered you bread, you would take it. Jesus offers you bread to spiritually nourish you; will you not receive it?");
            add_meditate_question(index, "9. Do you come to Jesus for what he can do for you or who he is?");

            add_close_prayer(index, "Thank God for providing everything you need for abundant living in this life and, more importantly, in the next. Ask God to give you the bread of heaven, Jesus Christ, and to give you spiritual eyes to see his beauty and a heart to love him.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=q8wLTsmFAUk', 'Excerpt : Do not love the world');
            add_further_link(index, 'https://www.youtube.com/watch?v=6FVvCcPUmhM', 'The World Crucified to Me and I to the World');
            add_further_link(index, 'https://www.youtube.com/watch?v=1zTjZwkN2UY', 'Why is salvation by works the predominantly held viewpoint?');
            add_further_link(index, 'https://www.youtube.com/watch?v=hfYsvcmzNM8', 'The Bread of Life: Knowing Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=YLZvJXmP7fo', 'What did Jesus mean when He said, “I am the Bread of Life”');
            add_further_link(index, 'https://www.youtube.com/watch?v=QF1LYafd5G8', 'Free Will and Divine Sovereignty”');
            add_further_link(index, 'https://www.youtube.com/watch?v=vR4g6_TkKD4', 'Jesus Satisfies All Your Thirsts');
            add_further_link(index, 'https://www.youtube.com/watch?v=YNFBQrzVRJk', 'Are You Satisfied With What Jesus Christ Has Done?');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=pwv6qot7MZ4', 'Do not love the world');
            add_further_link(index, 'https://www.youtube.com/watch?v=abVAUELTmz8', 'Saved by Grace');
            add_further_link(index, 'https://www.youtube.com/watch?v=B7N04XIkSTQ', 'Pastoral Thoughts on the Doctrine of Election');
        }

        function create_session_20(index) {
            add_main_video(index, "XoN8WyhkAgI");
            add_video_title(index, "A Hard Saying");
            add_reading(index, "John 6:22-71");

            //add more to open prayer 
            add_open_prayer(index, "We hope you will be comfortable with prayer by now, so we will give limited prompting from this session on. Prayer is such an important part of the Christian life, and so we encourage you to develop your own prayer habit and style. Going forward, we will summarise the lesson from each session to give you some direction on what to pray for.<br><br>Today's session we will continue with the discussion Jesus had with the crowd after his miraculous feeding of the 5,000 men. We will look at what it is to believe in Jesus and how we are to be saved.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Extraordinary claim - 0:25");
            add_watch_topic(index, "Spiritual Unity - 1:27");
            add_watch_topic(index, "A hard saying - 4:18");
            add_watch_topic(index, "Spirit not Flesh - 5:52");
            add_watch_topic(index, "Where can we go? - 7:43");
            add_watch_topic(index, "Impostor - 9:13");
            add_watch_topic(index, "I AM - 10:27");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "I AM: God is the title of the supreme being and creator, I AM is his personal name");
            add_watch_term(index, "Lord: master, someone who exercises authority over another");
            add_watch_term(index, "Son of man: title for Jesus pointing to the messiah");

            add_meditate_question(index, "1. What should we do when we come across a portion of scripture we can't understand?");
            add_meditate_question(index, "2. Jesus was more concerned with the truth than gaining or keeping followers. Are you willing to follow the truth regardless of the cost?");
            add_meditate_question(index, "3. Are you prepared to recognise and surrender to the Lordship of Jesus, make in king and master of your life?");
            add_meditate_question(index, "4. Will you have Jesus at any cost, or is there something you won't give up? Will he grant you eternal life on those terms?");
            add_meditate_question(index, "5. Why do you think most people will reject Jesus and go to hell?");
            add_meditate_question(index, "6. If you refuse to come to Jesus, where can you go to get eternal life?");
            add_meditate_question(index, "7. How terrible is it to be self-deceived, thinking you have eternal life and you end up in hell? How can you tell if you're self-deceived?");

            //add more to close prayer 
            add_close_prayer(index, "From now on, we will suggest a few things to thank and ask God for, but please begin to develop your own list of thanks and requests from each session.<br><br>Thank God that Jesus was prepared to give his life for us and that he was willing to lose friends to speak the truth. Ask God to help you see the true meaning of Jesus words and be prepared to have him at any cost.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=Ph3N7tZ5LV4', '‘This Is My Body, This Is My Blood’?');
            add_further_link(index, 'https://www.youtube.com/watch?v=f_VlGNnyazc', 'How to Read the Bible Well');
            add_further_link(index, 'https://www.youtube.com/watch?v=5JQOBMi4QS8', 'Excert : It Will Cost You Everything');
            add_further_link(index, 'https://www.youtube.com/watch?v=EsB3X-uWC7w', 'Jesus is Lord');
            add_further_link(index, 'https://www.youtube.com/watch?v=EsB3X-uWC7w', 'Cost of Salvation');
            add_further_link(index, 'https://www.youtube.com/watch?v=h8KYKLD6nu8', "Don't Skip a Meal With Christ");
            add_further_link(index, 'https://www.youtube.com/watch?v=cWVyCfha4LU', 'Son of Man');
            add_further_link(index, 'https://www.youtube.com/watch?v=hfYsvcmzNM8', 'The Bread of Life: Knowing Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=9nlvj9nNVCA', "How do I know if I'm really saved?");
            add_further_link(index, 'https://www.youtube.com/watch?v=2_-kxwCDrOg', 'I AM');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=gg08g7lxRoI', 'Jesus Came Not to Give, to Be Bread');
            add_further_link(index, 'https://www.youtube.com/watch?v=5JxJ5sFHEuA', 'Words of eternal life');
            add_further_link(index, 'https://www.youtube.com/watch?v=jVTELfJHxjU', 'Judas, The Counterfeit Disciple');
        }

        function create_session_21(index) {
            add_main_video(index, "lkqLWAT5eRk");
            add_video_title(index, "Mission of Jesus");
            add_reading(index, "John 7:1-25");

            add_open_prayer(index, "In today's session, we will start to understand something about Jesus' mission, his humility and love for sinners, and how he rescues them from what they desire and gives them what they need.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Secrecy - 0:25");
            add_watch_topic(index, "Humility - 2:40");
            add_watch_topic(index, "Love - 4:42");
            add_watch_topic(index, "Authority - 6:45");
            add_watch_topic(index, "Dangerous desires - 8:44");
            add_watch_topic(index, "The Feast - 10:00");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Messiah: the promised saviour and king of Gods people");
            add_watch_term(index, "Feast of Booths: jewish religious festival, celebrating the nation of israels deliverance from slavery in egypt and journey to the promise land");

            add_meditate_question(index, "1. What is more important, temporal relief from trials and oppression or eternal relief from death, judgement and hell?");
            add_meditate_question(index, "2. Jesus was God, and he became a man and submitted himself to ridicule so he might save you. Is this not a God worth seeking out?");
            add_meditate_question(index, "3. Instead of being worshipped and adored, Jesus took a crown of thorns, was hung on a wooden cross, beaten and spat upon, and received the full punishment for sin. He chose to do this for us. What an incredible display of love this is?");
            add_meditate_question(index, "4. Is it loving to witness someone or something harming another person and choose to stay silent out of fear of being disliked?");
            add_meditate_question(index, "5. Is it loving to stand by while someone goes hell and not warn them and show them the way to escape?");
            add_meditate_question(index, "6. Are you prepared to hear uncomfortable truths about yourself?");
            add_meditate_question(index, "7. In Jesus' time, everyone who encountered him acknowledged the power and authority in his speech. Shouldn't we consider their testimonies credible?");
            add_meditate_question(index, "8. Have you Have you considered that your natural desires and wants may not be good for you? If so, where can you find what is good for you?");
            add_meditate_question(index, "9. If the Bible were made up, would we expect to encounter seeming contradictions or difficult passages, when it would have been very easy to leave them out?");

            add_close_prayer(index, "Thank God for sending his Son and the love and humility of Jesus. Ask God to show you where your desires are wicked and give you the right heart to receive the truth. Help to trust Jesus and see the authority he has over his creation.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=vvkqmUygsCU', 'God Crushed Jesus Christ to Save Wretched Sinners');
            add_further_link(index, 'https://www.youtube.com/watch?v=lyAPhJVbuYM', 'Jesus and His Active Obedience');
            add_further_link(index, 'https://www.youtube.com/watch?v=knLq1Jzfo6s', 'The Unconditional Love of Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=7jrV6t-0At0', 'Did, Jesus lie?');
            add_further_link(index, 'https://coldcasechristianity.com/writings/ten-principles-when-considering-alleged-bible-contradictions/', 'How to deal with seeming contradictions');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=-ccfGXUw6zM', 'The Unparalleled Humility of Jesus');
            add_further_link(index, 'https://www.youtube.com/watch?v=V-hiu2qsVsw', 'Embracing the Claims of Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=aMc_gmYqDxk', 'The Authority of Jesus');
        }

        function create_session_22(index) {
            add_main_video(index, "pyW2FYFHb_0");
            add_video_title(index, "The Spirit promised");
            add_reading(index, "John 7:25-53");

            add_open_prayer(index, "In today's session, we'll look at how people received Jesus and encourage you to seek him out while you can. We will also discuss the benefits of knowing him. ");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Love or Hate? - 0:25");
            add_watch_topic(index, "Origins - 2:19");
            add_watch_topic(index, "Sympathy - 7:02");
            add_watch_topic(index, "Spiritual Thirst - 10:38");
            add_watch_topic(index, "Indwelling - 12:21");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Ancient of days: one of the titles of God");

            add_meditate_question(index, "1. Why does Jesus play such an important role in most religions around the world, and why is he regarded as the most significant figure in human history?");
            add_meditate_question(index, "2. With the significance of your eternal future on the line, have you spent enough time investigating Jesus Christ?");
            add_meditate_question(index, "3. How tragic that people reject Jesus because they have a misconception about who he is and have not taken the time to investigate further?");
            add_meditate_question(index, "4. How powerful must God be to have orchestrated human history so that Jesus was born in the exact location and time that he had predicted centuries before?");
            add_meditate_question(index, "5. The God who was incapable of suffering took on human form in order to suffer and save us. Isn't he a God worth considering?");
            add_meditate_question(index, "6. Isn't it encouraging to come to God knowing he understands exactly what we're going through?");
            add_meditate_question(index, "7. Christianity is not irrational and promotes critical thinking. Do you approach Christianity as a rational belief system, using your intellect to scrutinise its claims?");
            add_meditate_question(index, "8. Is seeking Jesus a priority for you today?");
            add_meditate_question(index, "9. Have you ever tried to find peace and fulfilment in the things of this world? Did you find everything you were looking for?");
            add_meditate_question(index, "10. Would you like God's Spirit to dwell in you, enabling you to live a righteous life while also being a help and comforter when you are in need? Will you not come to Jesus Christ and receive it?");

            add_close_prayer(index, "Thank God for working out history so that Jesus Christ could be born as a man and die for our sins. Ask him to assist you in seeking him and finding spiritual fulfilment through knowing him. Ask him for salvation and the Holy Spirit's indwelling.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=fwdhe-G0LFo', 'Is Jesus important?');
            add_further_link(index, 'https://www.youtube.com/watch?v=AkFI07vLJA0', 'Evidence for Jesus outside of the Bible.');
            add_further_link(index, 'https://www.youtube.com/watch?v=wX7Eb-llxbE', "Jesus' divine origin");
            add_further_link(index, 'https://www.youtube.com/watch?v=rKT-a2DqDSc', 'How Did Prophets See the Future? Part I');
            add_further_link(index, 'https://www.youtube.com/watch?v=8gARYCVYrkY', 'How Did Prophets See the Future? Part II');
            add_further_link(index, 'https://www.youtube.com/watch?v=AOxrDKCH2BQ', 'How Did Prophets See the Future? Part III');
            add_further_link(index, 'https://www.youtube.com/watch?v=M2VJelWl_Fs', 'Can God sympathize with our weaknesses.');
            add_further_link(index, 'https://www.youtube.com/watch?v=mkIyFRLI6eU', 'Great invitation');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=V-hiu2qsVsw', 'Embracing the claims of Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=PA2J6mfN7Xw', 'The Supremacy of Christ in Suffering');
            add_further_link(index, 'https://www.youtube.com/watch?v=8Wtl4CYSkoA', 'Is Christianity rational?');
            add_further_link(index, 'https://www.youtube.com/watch?v=fY0afczuxjY', 'Out of the heart will flow rivers of living water');
        }

        function create_session_23(index) {
            add_main_video(index, "eSMAXD5TfoU");
            add_video_title(index, "Trap for Jesus");
            add_reading(index, "John 8:1-11");

            add_open_prayer(index, "Today's session will focus on the foundations of morality and how a holy, just God can forgive sinful people. We'll also discuss God's purpose for marriage and its implications.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Morality - 0:25");
            add_watch_topic(index, "Marriage - 3:15");
            add_watch_topic(index, "Justice and Mercy - 6:17");
            add_watch_topic(index, "Hypocrisy - 8:58");
            add_watch_topic(index, "Salvation and Works - 10:35");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Mercy: granting a pardon from the punishment we deserve");

            add_meditate_question(index, "1. We recognise that morality is objective, and it is always wrong to murder people for our own pleasure or power, but Where do the objective standards and knowledge come from?");
            add_meditate_question(index, "2. What lessons can we draw from marriage about our relationship with Christ and his Church?");
            add_meditate_question(index, "3. By offering us mercy, Jesus Christ signed his own death warrant. What love would pay such a price?");
            add_meditate_question(index, "4. The first step towards salvation is to recognise our sinfulness; have you reached the point where you understand the gravity of your sin?");
            add_meditate_question(index, "5. Is there any unforgiveness in your heart towards another person?");
            add_meditate_question(index, "6. Why should God forgive us a huge debt when we refuse to forgive others for a much smaller one?");
            add_meditate_question(index, "7. Have you been set free from the controlling power of sin?");

            add_close_prayer(index, "Thank God for the sacrifice that allowed him to forgive us while maintaining his character. Thank him for going to such lengths to achieve this on our behalf. Ask him to continue revealing his love and to give you the strength and desire to turn from your sin and towards him.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=2JXpzNPt67U', 'Atheist & Christian on Morality');
            add_further_link(index, 'https://www.youtube.com/watch?v=OxiAikEk2vU', 'Moral argument for God');
            add_further_link(index, 'https://www.youtube.com/watch?v=4vAq9sWgZ74', 'Marriage is about Christ and the Church');
            add_further_link(index, 'https://www.youtube.com/watch?v=FHy34yGR57k', 'The Making and Meaning of Marriage');
            add_further_link(index, 'https://www.youtube.com/watch?v=7pfqvLmhZUk', 'The Divine Dilemma');
            add_further_link(index, 'https://www.youtube.com/watch?v=jOKDZKNnJWA&t=8s', 'The Unforgiving Servant ');
            add_further_link(index, 'https://www.youtube.com/watch?v=e9BMU9aMRJw', "Don't Go Back to Your Sin");
            add_further_link(index, 'https://www.youtube.com/watch?v=9HDuv3ghRfo', 'Stop Taking Sin So Lightly');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=g7OLQqYk708', 'The Divine Dilemma');
            add_further_link(index, 'https://www.youtube.com/watch?v=XZ99sbrQCuU', 'Passion for the World or Christ?');
        }

        function create_session_24(index) {
            add_main_video(index, "kaVHiCojD60");
            add_video_title(index, "I AM the Light");
            add_reading(index, "john 8:12-38");

            add_open_prayer(index, "In today's session, we will discuss what it means for Jesus to be the light of the world, as well as the various reactions of those who heard him speak. We will also consider our relationship with sin.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "I AM - 0:25");
            add_watch_topic(index, "The Only Light - 3:26");
            add_watch_topic(index, "The Challenge - 5:10");
            add_watch_topic(index, "God's Timing - 6:39");
            add_watch_topic(index, "Some Believe - 8:24");
            add_watch_topic(index, "Slaves to Sin - 10:25");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "I AM: God is the title of the supreme being and creator, I AM is his personal name");
            add_watch_term(index, "Pharisee: Jewish religious and political leaders of Jesus day");
            add_watch_term(index, "Doctrine: set of beliefs");
            add_watch_term(index, "Repent: turn from sin and trusting in our own righteousness, turning to Jesus and trusting in him");

            add_meditate_question(index, "1. When it comes to who you are, do you base your answer on how you feel, what society tells you, or what the Bible says you are?");
            add_meditate_question(index, "2. What differences do you see between what modern culture teaches you about yourself and what the Bible teaches?");
            add_meditate_question(index, "3. Why did Jesus refer to himself as 'the light of the world'?");
            add_meditate_question(index, "4. What is the darkness that Jesus has come to deliver us from?");
            add_meditate_question(index, "5. What is the trajectory of your life, towards or away from Jesus?");
            add_meditate_question(index, "6. Why is it critical that we move towards Jesus rather than away?");
            add_meditate_question(index, "7. What does it mean to abide in Jesus' word, and are you doing so?");
            add_meditate_question(index, "8. Are you a slave to sin, or have you been freed? How can you be certain?");

            add_close_prayer(index, "Thank God for sending Jesus Christ to bring light to our dark world. Ask God to help you walk in that light and free you from slavery to your sin.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=2_-kxwCDrOg', 'I AM meaning');
            add_further_link(index, 'https://www.youtube.com/watch?v=UMGTzNJc8Ys', 'The I AM Sayings of Jesus');
            add_further_link(index, 'https://www.youtube.com/watch?v=tM4mjTK2IfM', 'What did Jesus mean when He said, “I am the Light of the World”');
            add_further_link(index, 'https://www.youtube.com/watch?v=fnsCL7WNua4', 'If You Abide in My Word, You Are Truly My Disciples');
            add_further_link(index, 'https://www.youtube.com/watch?v=8IseOKwjiNw', 'Slaves To Sin or Slaves To God');
            add_further_link(index, 'https://www.youtube.com/watch?v=cSJV5Vs3NZ4', 'Set Free from Sin');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=07x8335999I', 'I Am the Light of the World');
            add_further_link(index, 'https://www.youtube.com/watch?v=E44Ghw9bO4g', 'The Light of the World');
            add_further_link(index, 'https://www.youtube.com/watch?v=cV4-65Z5uSg', 'The Fourfold Witness');
            add_further_link(index, 'https://www.youtube.com/watch?v=WX377Qn44Ao', 'A Plan for Dying in Your Sins');
            add_further_link(index, 'https://www.youtube.com/watch?v=RudgOdcgsxI', 'If My Words Abide in You');
            add_further_link(index, 'https://www.youtube.com/watch?v=rkrlPP8s3_o', 'Are you Struggling Against Sin or a Slave of Sin?');
        }

        function create_session_25(index) {
            add_main_video(index, "LlPe-bAXg6A");
            add_video_title(index, "Greater than Abraham");
            add_reading(index, "John 8:31-59");

            add_open_prayer(index, "In today's session, we will consider our spiritual condition. We will look at the importance of our spiritual condition in relation to faith, and we will also consider again Jesus' statements of divinity.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Presupposition - 0:25");
            add_watch_topic(index, "Abraham's belief - 3:13");
            add_watch_topic(index, "Who's your Father? - 7:38");
            add_watch_topic(index, "Never see death - 9:52");
            add_watch_topic(index, "Before Abraham - 11:40");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Presupposition: Something firmily believed and assumed to be true");
            add_watch_term(index, "Righteousness: A right standing before God, being in a right relationship with him");

            add_meditate_question(index, "1. What presuppositions do you have about Jesus? Are they based on what your own feelings or what you have read in the Bible?");
            add_meditate_question(index, "2. Why is our spiritual condition so important with regard to faith?");
            add_meditate_question(index, "3. According to the bible, what do we have to do to be saved?");
            add_meditate_question(index, "4. Who is your spiritual father? Is it God or the devil? How can you tell?");
            add_meditate_question(index, "5. What is the biblical teaching on death?");
            add_meditate_question(index, "6. What did Jesus mean when he said, 'Before Abraham was, I AM'?");
            add_meditate_question(index, "7. If Jesus never claimed to be God, why did people continually try to kill him for blasphemy?");

            add_close_prayer(index, "Thank God for sending Jesus Christ that we might escape death. Ask God to help you see your spiritual condition and to grant you faith.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=JfneYRkoWp8', 'The Light of the Gospel of the Glory of Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=fSnv1VRWAPk', 'Abraham Believed God');
            add_further_link(index, 'https://www.youtube.com/watch?v=ha-3kT_ZUEY', 'What Does Being Spiritually Dead Mean?');
            add_further_link(index, 'https://www.youtube.com/watch?v=TeWTb_Ng-p8', 'Before Abraham Was, I AM');
            add_further_link(index, 'https://www.youtube.com/watch?v=qV6dDwET7Gg', 'Why Do Christians Die?: Facing the Last Enemy');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=3NEPugQ2ni0', 'Abraham Justified by Faith');
        }

        function create_session_26(index) {
            add_main_video(index, "Piaaw-JsbAE");
            add_video_title(index, "Sight to the blind");
            add_reading(index, "John 9:1-41");

            add_open_prayer(index, "In today's session, we will look at the soverignty of God, the dangers of spiritual blindness and the value of the soul");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "God's ordination - 0:25");
            add_watch_topic(index, "The dilemma - 2:40");
            add_watch_topic(index, "Just a prophet? - 4:52");
            add_watch_topic(index, "Sinner? - 6:51");
            add_watch_topic(index, "Blind but now I see - 9:06");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Spiritual eyes: that which we use to see spiritual truth, the ability to understand and accept spiritual things");
            add_watch_term(index, "Soul: The immortal part of a person, the essence of who we are, our mind, will and emotions");

            add_meditate_question(index, "1. How do you feel about the idea that God ordains everything that happens in the world and our lives?");
            add_meditate_question(index, "2. How can a prophet save a sinner from the judgement of God?");
            add_meditate_question(index, "3. Are your spiritual eyes open? If not what can you do?");
            add_meditate_question(index, "4. Have you got preconceived ideas about Jesus that are not based on the Bible?");
            add_meditate_question(index, "5. What do you already know about Jesus?");
            add_meditate_question(index, "6. How much is your eternal soul worth? What would you prepared to exchange it for?");
            add_meditate_question(index, "7. What is Jesus worth to you? What would you be prepared to give up for him?");

            add_close_prayer(index, "Thank God that he first love us in sending his Son, Jesus to save us. Ask that God will grant you spiritual eyes to see and a heart to worship Jesus.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=nSSLLpVChng', 'Has God predetermined every detail in the universe?');
            add_further_link(index, 'https://www.youtube.com/watch?v=6vh08Uv9Ft8', 'All Things Work Together for Good: Romans 8:28, Part 1');
            add_further_link(index, 'https://www.youtube.com/watch?v=IVcCoesyCAA', 'Do You Love God? Romans 8:28, Part 2');
            add_further_link(index, 'https://www.youtube.com/watch?v=HJBSFwds0Ek', 'Called According to God’s Purpose: Romans 8:28, Part 3');
            add_further_link(index, 'https://www.youtube.com/watch?v=x8NaRTQ_t8A', 'The Only Solution to Spiritual Blindness');
            add_further_link(index, 'https://www.youtube.com/watch?v=oA1ngfo7vLY', 'I Was Blind, but Now I See');
            add_further_link(index, 'https://www.youtube.com/watch?v=j1dsuHBbpvA', 'Son of God, Son of Man');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=xVAQbN25R4g', 'The Eternal Decrees of God');
            add_further_link(index, 'https://www.youtube.com/watch?v=6XufrwXC_Zs', 'Once I Was Blind, But Now I See');
        }

        function create_session_27(index) {
            add_main_video(index, "1wEBNEbwBKs");
            add_video_title(index, "The good shepherd");
            add_reading(index, "John 10:1-21");

            add_open_prayer(index, "In today's session, we will look at Jesus pertrayed as the good shepherd and the importance of hearing his voice.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "His entrance - 0:25");
            add_watch_topic(index, "His voice - 2:02");
            add_watch_topic(index, "His love - 3:48");
            add_watch_topic(index, "His protection - 6:50");
            add_watch_topic(index, "I AM the door - 9:38");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Parable: Story or explanation of a natural event to illustrate a spiritual truth");
            add_watch_term(index, "Prophets: Some who has been authorised by God to speak on his behalf");
            add_watch_term(index, "Covenant:  divine-human agreement, established by God’s authority, ratified by sacrifice, supported by promises and obligations, and designed to display God’s steadfast faithfulness.");
            add_watch_term(index, "Kingdom of God: rule of an eternal, sovereign God over all the universe");
            add_watch_term(index, "Faith: belief and trust in God and his promises, especially as it relates to salvation.");

            add_meditate_question(index, "1. Why did God announce beforehand clearily who the good shepherd would be and how he would come?");
            add_meditate_question(index, "2. What does it mean that Jesus is the good shepherd? and what does it tell us about God?");
            add_meditate_question(index, "3. In what way does Christianity differ from other religions, with regards to belonging to the God?");
            add_meditate_question(index, "4. What does it mean to hear the voice of Jesus?");
            add_meditate_question(index, "5. Is the person, ideology or religion you follow willing to die for you? Does it have to power to overceom death on your behalf?");
            add_meditate_question(index, "6. What price was God willing to pay to save you?");
            add_meditate_question(index, "7. What did Jesus mean when he said, 'I am the door'?");

            add_close_prayer(index, "Prayer, thank God for his pastoral care and love for his people. Ask, that your spiritual ears be opened that you might hear the voice of the good shepherd");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=mEDlb6znvGA', 'Prophecies that JESUS fulfilled');
            add_further_link(index, 'https://www.youtube.com/watch?v=0C94nqDcq9A', 'Jesus’s Sheep Hear His Voice — What’s That Mean?');
            add_further_link(index, 'https://www.youtube.com/watch?v=3Rp7G7OAg10&', 'Jesus said I am the DOOR');
            add_further_link(index, 'https://www.youtube.com/watch?v=ZW57S8lz5tM', 'The Sheep Gate: Knowing Christ');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=dAJRMlBXfYQ', 'The Sheep Hear His Voice');
            add_further_link(index, 'https://www.youtube.com/watch?v=Q9OZVwhhvmc', 'I have Other Sheep That Are Not of This Fold');
        }

        function create_session_28(index) {
            add_main_video(index, "Vekbabcexaw");
            add_video_title(index, "One with the Father");
            add_reading(index, "John 10:22-42");

            add_open_prayer(index, "In todays session, we will look further at the relationship between Jesus and the Father, discuss the concept of spiritually deafness, and the security of the believer.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Historical Authenticity - 0:25");
            add_watch_topic(index, "The Interrogation - 1:34");
            add_watch_topic(index, "Spiritually deaf - 4:39");
            add_watch_topic(index, "Hand of God - 7:17");
            add_watch_topic(index, "In the Father - 8:39");
            add_watch_topic(index, "Lesser to Greater - 10:54");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Holy Spirit: The third person of the Trinity");
            add_watch_term(index, "Trinity: The nature of God, that he is one being yet subsits in three persons, the Father, the Son and the Holy Spirit");
            add_watch_term(index, "Divine: the nature and attributes of God");
            add_watch_term(index, "Blasphemy: Claming to be God or to have the authority of God, when you do not");
            add_watch_term(index, "Repentance: Changing your mind about sin, turning from it and trusting in Jesus Christ for salvation");
            add_watch_term(index, "Yahweh: The personal name of the one true living God, the creator of the universe");
            add_watch_term(index, "a fortiori argument: A logical argument that if something is true in a lesser case, it must be even more true in a greater case");

            add_meditate_question(index, "1. Examine your motives for seeking Jesus, are they to genuinely find the truth?");
            add_meditate_question(index, "3. Does the truth that God chooses who to save scare you? If so, why do you think your scared and very other few people are?");
            add_meditate_question(index, "4. What does the parable about the shepherd with 100 sheep tell us about God?");
            add_meditate_question(index, "5. For those who trust in Jesus, what can snatch them from Gods hands?");
            add_meditate_question(index, "6. Why was Jesus charged with blasphemy, wherever he went?");

            add_close_prayer(index, "Thank God for the authenticity of the Bible and the evidence that supports it. Thank him for the security we have in Christ, that nothing can snatch us from his hand. Ask God to help you hear his voice and to trust in him.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=dJjSa4LwJ4s', 'VERIFIED! The Biblical accuracy & reliability!');
            add_further_link(index, 'https://www.youtube.com/watch?v=VCtC7xgc_ds', 'Am I choosen?');
            add_further_link(index, 'https://www.youtube.com/watch?v=tJewh_Zq-PE', 'What if I am not one of his sheep');
            add_further_link(index, 'https://www.youtube.com/watch?v=8AJ9cYbhgvQ', 'Can Christians Lose Their Salvation?');
            add_further_link(index, 'https://www.youtube.com/watch?v=EOkIvuxKFm8', 'I and the Father are one in John');
            add_further_link(index, 'https://www.youtube.com/watch?v=ZBsxLm2wNs8', 'I said, “You are gods”');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=LxyEpPL-nH0', 'Can I still come to Jesus?');
            add_further_link(index, 'https://www.youtube.com/watch?v=GBrV75GLSHw', 'Safety for Gods people');
            add_further_link(index, 'https://www.youtube.com/watch?v=C82oPC0Sr30', 'I and the Father Are One');
        }

        function create_session_29(index) {
            add_main_video(index, "GecxAM5CYv8");
            add_video_title(index, "The resurrection and the life ");
            add_reading(index, "John 11:1-27");

            add_open_prayer(index, "In today's session, we will look at the purpose for our lives, the soverignty of God in suffering, and the resurrection life of Jesus Christ.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Mistaken? - 0:25");
            add_watch_topic(index, "God's Glory - 2:19");
            add_watch_topic(index, "Sovereignty and Trust - 4:28");
            add_watch_topic(index, "Darkness is coming - 6:02");
            add_watch_topic(index, "Blessing from sorrow - 8:03");
            add_watch_topic(index, "I AM the Resurrection - 9:35");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Resurrection: The resurrection of the body after death and to be reunited with the soul");
            add_watch_term(index, "Ordained: To be appointed or decreed by God");
            add_watch_term(index, "Supernatural: That which is beyond the natural world and not bound by the laws of nature");

            add_meditate_question(index, "1. What is the purpose for reading the Bible?");
            add_meditate_question(index, "2. Why did God make you? What is your purpose?");
            add_meditate_question(index, "3. How can we trust God when we don't understand what he is doing?");
            add_meditate_question(index, "4. Does the fact that God ordains everything that happens in the comfort or scare you? Why?");
            add_meditate_question(index, "5. Are you going to be ready when the day of darkness comes?");
            add_meditate_question(index, "6. What did Jesus mean when he said, 'I am the resurrection and the life'?");
            add_meditate_question(index, "7. Are you ready for the resurrection? Do you have the resurrection life of Jesus Christ in you?");

            add_close_prayer(index, "Thank God for life and for the resurrection life through Jesus Christ. Ask him to help you trust in him even through suffering and prepare you for the day when darkness closes in by granting you the light of Christ.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=Z12ztkJj3Ew', 'Creation vs. The glory of God');
            add_further_link(index, 'https://www.youtube.com/watch?v=Mi7e5y8DwAs', 'Ubiquity of Glory of God in Creation');
            add_further_link(index, 'https://www.youtube.com/watch?v=GCXgMpy_WKc', 'Why God Created Us');
            add_further_link(index, 'https://www.youtube.com/watch?v=HdNSxbHe8NM', 'Worth Every Second: Vaneetha’s Joy in Suffering');
            add_further_link(index, 'https://www.youtube.com/watch?v=a-9RPTPnIR0', 'How Can God Be Sovereign and Good and Allow Suffering?');
            add_further_link(index, 'https://www.youtube.com/watch?v=u4G3RY3h_V0', 'Joni Eareckson Tada: Refined by Fire');
            add_further_link(index, 'https://www.youtube.com/watch?v=LiKOEKE9xHE', 'A Biblical Theology of Resurrection');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=J_DKmBOJfKE', 'Trusting God in the Dark');
            add_further_link(index, 'https://www.youtube.com/watch?v=UkHYwz-596I', 'Trusting God Through Trials');
            add_further_link(index, 'https://www.youtube.com/watch?v=ywP8t7e4h0U', 'Jesus Is the Resurrection and the Life');
        }

        function create_session_30(index) {
            add_main_video(index, "kGWKFMihYkE");
            add_video_title(index, "Lazarus raised");
            add_reading(index, "John 11:1-57");

            add_open_prayer(index, "In today's session, we will look at the reason Jesus can sympathise with our sufering, the importance of faith in Jesus, and Jesus power of death and the wicked deeds of men");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "The sisters - 0:25");
            add_watch_topic(index, "The immanent God - 1:58");
            add_watch_topic(index, "Missing the point - 3:22");
            add_watch_topic(index, "Faith - 5:58");
            add_watch_topic(index, "Rasing of Lazarus - 8:26");
            add_watch_topic(index, "The unwitting Prophet - 10:53");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Immanent : God being present and active in the world, as opposed to being distant or uninvolved");
            add_watch_term(index, "Transcendent : God being above and beyond the world, not limited by it, and not bound by its laws");
            add_watch_term(index, "Substitute : To take the place of another, in regards to salvation, for Jesus to take our punishment for sin himself");
            add_watch_term(index, "Repentance : To recognise our sinfulness, to turn from it and trust in Jesus Christ for salvation");
            add_watch_term(index, "Eternal decrees : That which God has determined to come to pass before he created the world");

            add_meditate_question(index, "1. Do you believe Jesus cares and knows what you need?");
            add_meditate_question(index, "2. Can you relate to Jesus who not a distant God but expereinced human pain and emotions?");
            add_meditate_question(index, "3. Have you ever felt angry with God? Seeing Jesus' interaction with Mary and Martha has it changed your mind?");
            add_meditate_question(index, "4. How bad a sin is unbelief, compared to murder or adultery?");
            add_meditate_question(index, "5. Do you believe when God promises, he can not fail to deliver?");
            add_meditate_question(index, "6. How does God handle wicked people freely doing wicked things?");

            add_close_prayer(index, "Thank God for entering into his creation and sharing our suffering. Ask him to help you trust in his goodness and sovereignty, and to see the power he has over death");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=MtTPvNsrpq8', 'Does God Direct All the Details of My Life?');
            add_further_link(index, 'https://www.youtube.com/watch?v=S3njE_wU6FY', 'How Can I Cast My Cares on God?');
            add_further_link(index, 'https://www.youtube.com/watch?v=eUDjI3T8XQ0', 'Why did Jesus weep at the death of Lazarus?');
            add_further_link(index, 'https://www.youtube.com/watch?v=6vh08Uv9Ft8', 'All Things Work Together for Good for Gods people');
            add_further_link(index, 'https://www.youtube.com/watch?v=iDKmdpEBtYE', 'What Is the Nature of Unbelief?');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=n-Gl3YmFAfk', 'God Knows All about Me');
            add_further_link(index, 'https://www.youtube.com/watch?v=7WCkqdLwuZ8', 'The Tenderness of Jesus');
            add_further_link(index, 'https://www.youtube.com/watch?v=KER9E1_v4BQ', 'Assurance: To the Uncertain and to the Discouraged');
            add_further_link(index, 'https://www.youtube.com/watch?v=7fdi1D99Ung', 'Sin of Unbelief');
            add_further_link(index, 'https://www.youtube.com/watch?v=IuRuQ5JGYjM', 'Lazarus Raised');
        }

        function create_session_31(index) {
            add_main_video(index, "AW0lj65xOCs");
            add_video_title(index, "Right Worship");
            add_reading(index, "John 12:1-19");

            add_open_prayer(index, "In today’s session, we will look at the significance of the timing of Jesus’ death and what true worship is. ");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "The Passover - 0:25");
            add_watch_topic(index, "Lavish Worship - 3:55");
            add_watch_topic(index, "Misplaced Worship - 6:31");
            add_watch_topic(index, "The Plot - 8:37");
            add_watch_topic(index, "Triumphant entry - 10:56");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Passover: An ancient Jewish feast commemorating Israel’s escape from slavery in Egypt.");
            add_watch_term(index, "Destroying angel: An angel sent by God to kill the firstborn sons of Egypt.");
            add_watch_term(index, "Sacrificial lamb: An animal killed as part of religious rituals, symbolizing Jesus’ death.");
            add_watch_term(index, "Hell: A place of eternal punishment for the wicked.");

            add_meditate_question(index, "1. What is the significance of the day and hour of Jesus’ death?");
            add_meditate_question(index, "2. What is worship, and what or whom do you worship?");
            add_meditate_question(index, "3. Is there anything you would not give up to know Jesus?");
            add_meditate_question(index, "4. What was the difference between Mary and Judas?");
            add_meditate_question(index, "5. Why does rejecting Jesus lead to greater wickedness?");
            add_meditate_question(index, "6. How did Jesus use His authority as King?");

            add_close_prayer(index, "Thank God for the clarity with which He has revealed His way of salvation, and for Jesus, who used His authority as a King not to be served, but to serve and to give His life for His subjects. Ask Him to examine your life and show you what or whom you worship. Pray that you might see Jesus in all His beauty and truly worship Him. ");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=tbwylmj26SU', 'Mind Blowing Significance of Passover');
            add_further_link(index, 'https://www.youtube.com/watch?v=pn69quaqWO8', 'What is worship');
            add_further_link(index, 'https://www.youtube.com/watch?v=96yDBepUokg', 'True worship');
            add_further_link(index, 'https://www.youtube.com/watch?v=yRMiWqRgLXU', 'What are the Causes and Solutions for a Hardened Heart?');
            add_further_link(index, 'https://www.youtube.com/watch?v=RSY0YN5aQwE', 'What is the significance of the triumphal entry?');
            add_further_link(index, 'https://www.youtube.com/watch?v=skLz-1yDN3I', 'It Will Cost You Everything');
            add_further_link(index, 'https://www.youtube.com/watch?v=Tid1ubamw3Q', 'The Cost of Discipleship');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=0woIgaw5XxM', 'The Final Passover');
            add_further_link(index, 'https://www.youtube.com/watch?v=z5JULRWNN50', 'Worshiping a holy God');
            add_further_link(index, 'https://www.youtube.com/watch?v=hYoIrAHrWdE', 'The Anointing at Bethany');
            add_further_link(index, 'https://www.youtube.com/watch?v=0SGPWtqh_Bg', 'Jesus is King');
        }

        function create_session_32(index) {
            add_main_video(index, "wdSR2OSmO_k");
            add_video_title(index, "The hour is now");
            add_reading(index, "John 12:20-50");

            add_open_prayer(index,"In today’s session, we will look at the implications of Jesus’ death and how it nullifies the accusations of Satan. We will also consider the dangers of unbelief.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Die to live - 0:25");
            add_watch_topic(index, "Counting the cost - 3:15");
            add_watch_topic(index, "Satan cast down - 5:10");
            add_watch_topic(index, "Darkness of mind - 7:22");
            add_watch_topic(index, "Last public address - 11:09");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Gentile: A non-Jewish person.");
            add_watch_term(index, "Glorification: In Christian theology, Jesus being honored through death, resurrection, and ascension.");
            add_watch_term(index, "Exaltation: Being raised to the highest honour, often used for Jesus after resurrection.");
            add_watch_term(index, "Debt of sin: The idea that sin incurs punishment, which must be paid.");
            add_watch_term(index, "Lawlessness: Sin, breaking God’s law.");
            add_watch_term(index, "Atoning death: Jesus’ sacrificial death that pays our debt of sin and thereby makes forgiveness possible.");
            add_watch_term(index, "Messiah: The promised savior/king in Jewish and Christian belief, Jesus.");
            add_watch_term(index, "Spiritual blindness: The inability to recognize truth about God.");
            add_watch_term(index, "Day of judgment: The final day when God judges all people.");

            add_meditate_question(index, "1. What does the parable of the grain of wheat teach?");
            add_meditate_question(index, "2. Why did Jesus have to suffer as a human being?");
            add_meditate_question(index, "3. Spend some time reflecting on the extent of Jesus’ sufferings.");
            add_meditate_question(index, "4. What are the implications of Jesus paying the debt of sin?");
            add_meditate_question(index, "5. Does Satan have a valid accusation against you?");
            add_meditate_question(index, "6. What are the dangers of persistent unbelief?");
            add_meditate_question(index, "7. What are the implications of hearing God’s word and rejecting it?");

            add_close_prayer(index,"Thank God for sending His Son to die and for the pain He suffered so that we might be saved. Ask Him to help you see the cost of our salvation and the freedom from judgment given to those who believe. Pray for help to believe and to receive the Word of God fully.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=n6wKQGiBmHA', 'Jesus, the Grain of Wheat');
            add_further_link(index, 'https://www.youtube.com/watch?v=UnKgXCuy7tM', 'Die to Self, Surrender to Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=rEPuC2jUctY', 'Am I Completely Surrendered to Christ?');
            add_further_link(index, 'https://www.youtube.com/watch?v=xnNLajNNZPI', 'Why Christ Had to Suffer');
            add_further_link(index, 'https://www.youtube.com/watch?v=ZXGSH3jRRtQ', 'No Condemnation Now I Dread');
            add_further_link(index, 'https://www.youtube.com/watch?v=IVjJFReBW64', 'Hardening of sin');
            add_further_link(index, '', '');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=FojLxsDlV3g', 'If a Grain of Wheat Dies, It Bears Much Fruit');
            add_further_link(index, 'https://www.youtube.com/watch?v=FhDf-GAd8TQ', 'For This Purpose I Have Come to This Hour');
            add_further_link(index, 'https://www.youtube.com/watch?v=6-xx_mt2ung', 'Christ Lifted Up!');
            add_further_link(index, 'https://www.youtube.com/watch?v=xrCeXb1EnkY', 'The Blindness of Unbelief');
            add_further_link(index, 'https://www.youtube.com/watch?v=AEa2QH0wYQc', 'When God’s Patience Runs Out');
        }

        function create_session_33(index) {
            add_main_video(index, "DILtnExuHZA");
            add_video_title(index, "The servant King");
            add_reading(index, "John 13:1-20");

            add_open_prayer(index,"In today’s session, we will look at the aspects of God's love and His humility. We will also consider how a Christian should live in light of what Jesus has done.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "The Hour - 0:25");
            add_watch_topic(index, "Aspects of Love - 2:21");
            add_watch_topic(index, "Servant King - 4:59");
            add_watch_topic(index, "Cleansed of sin - 7:21");
            add_watch_topic(index, "Our example - 9:35");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Ascension: Jesus returning to heaven after his resurrection.");
            add_watch_term(index, "Dead in sin: Spiritually lifeless without God and subject to his wrath");
            add_watch_term(index, "Born again: Spiritual rebirth, granted new nature to love and serve God");
            add_watch_term(index, "Unregenerate: State of spiritual deadness");
            add_watch_term(index, "Incarnation: The act of God the Son becoming human in the person of Jesus Christ.");

            add_meditate_question(index, "1. Why was the death of Jesus the most important event in history?");
            add_meditate_question(index, "2. Does God love everybody in the same way and to the same extent?");
            add_meditate_question(index, "3. In what way does God love His own?");
            add_meditate_question(index, "4. Why did Jesus wash His disciples’ feet?");
            add_meditate_question(index, "5. What is the incarnation, and why was it so incredible?");
            add_meditate_question(index, "6. Who are the ones who enter the kingdom of God?");
            add_meditate_question(index, "7. In light of Jesus’ humility, how should we live?");
            add_meditate_question(index, "8. Why did Judas betray Jesus?"); 

            add_close_prayer(index,"Thank God for the humility and love of Christ. Ask Him to help you see the beauty of God's love and the incredible humility He has shown. Pray that you might trust in Christ and become like His Son, so that you may love others as He did.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=8LceNxnna4M', 'Jesus does not love everybody the same');
            add_further_link(index, 'https://www.youtube.com/watch?v=vV64EyiawU4', 'Can we say "Christ died for you" to everyone?');
            add_further_link(index, 'https://www.youtube.com/watch?v=_wb6CvvSZ5Q', 'Does God elect His people to salvation based on any condition they have met?');
            add_further_link(index, 'https://www.youtube.com/watch?v=L11aniUYocw', 'What was the significance of Jesus washing the feet of the disciples?');
            add_further_link(index, 'https://www.youtube.com/watch?v=SUWBelEa_6o', 'Incarnation: What Did Jesus Do?');
            add_further_link(index, 'https://www.youtube.com/watch?v=coNf5_Tz7Fs', 'The True Meaning of Jesus Washing The Disciples Feet');
            add_further_link(index, 'https://www.youtube.com/watch?v=Ji4Z_kJiCYA', 'Jesus Commands Christians to Love Each Other');
            add_further_link(index, 'https://www.youtube.com/watch?v=DX3tSWQNwDk', 'Is Christianity Good for the World');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=pR7FE08HjW4', 'An Everlasting Love: The Love of God');
            add_further_link(index, 'https://www.youtube.com/watch?v=Lo6b4dckj5A', 'The Way God Loves You');
            add_further_link(index, 'https://www.youtube.com/watch?v=FQJ6MFyQjZs', 'The Way of Humility');
            add_further_link(index, 'https://www.youtube.com/watch?v=9vPmdmD9hRA', 'Jesus Washing His Disciples Feet!');
        }

        function create_session_34(index) {
            add_main_video(index, "iXnuNAWXdgs");
            add_video_title(index, "The night is coming");
            add_reading(index, "John 13:12-38");

            add_open_prayer(index, "In today’s session, we will consider God’s sovereignty and man’s accountability for his actions. We will look at what Jesus did for us that we could not do for ourselves, and how this becomes the incentive for Christian love.");  

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "The Betrayer - 0:25");
            add_watch_topic(index, "Betrayal of love - 3:19");
            add_watch_topic(index, "Hardening heart - 5:08");
            add_watch_topic(index, "Love demonstrated - 8:35");
            add_watch_topic(index, "Denial foretold - 10:24");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Idolatry: loving or putting something above God.");
            add_watch_term(index, "Rabbi: a Jewish teacher.");
            add_watch_term(index, "Lord: used by Jews instead of God personal name.");
            add_watch_term(index, "God man: Jesus, who is fully God and fully human.");
            add_watch_term(index, "Last Supper: Jesus’ final meal with His disciples before His death.");
            add_watch_term(index, "Faithlessness: not trusting or believing God.");
            add_watch_term(index, "Sovereign control: God ruling over everything with complete authority.");
            add_watch_term(index, "Hell: a place of punishment and eternal separation from God.");
            add_watch_term(index, "Glorified: showing God’s greatness and honour.");

            add_meditate_question(index, "1. Why did Jesus choose Judas, even though He knew Judas would betray Him?");
            add_meditate_question(index, "2. What made Judas’ betrayal worse than any other betrayal?");
            add_meditate_question(index, "3. What is idolatry?");
            add_meditate_question(index, "4. How can you know if you have an idol?");
            add_meditate_question(index, "5. How do you feel knowing that God chooses whom He loves?");
            add_meditate_question(index, "6. How are we responsible for our actions if God is sovereign?");
            add_meditate_question(index, "7. Why is Christianity unique in its call to love one another?");
            add_meditate_question(index, "8. What does it mean for us that death has been defeated?");
            add_meditate_question(index, "9. What two mistakes in reasoning did Peter make?");

            add_close_prayer(index, "Thank God for defeating death and opening the way of salvation. Ask Him to help you grapple with His sovereignty. If you have not yet come to Christ, ask God to help you do so, to turn from idols, and to trust in Him.");  

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=ed4rVdaZ-EQ', 'Why Did Jesus Choose Judas?');
            add_further_link(index, 'https://www.youtube.com/watch?v=QF1LYafd5G8', 'Free Will and Divine Sovereignty');
            add_further_link(index, 'https://www.gotquestions.org/Satan-entered-into-him.html', 'What does “Satan entered into him”');
            add_further_link(index, 'https://www.youtube.com/watch?v=hyuVeqa3THo', 'What Is Idolatry?');
            add_further_link(index, 'https://www.youtube.com/watch?v=k1Fwc81d_-M', 'Four Signs Food Has Become an Idol');
            add_further_link(index, 'https://www.youtube.com/watch?v=Vuv8lnbNXrs', 'Why Does God Choose Some and Not Others?');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=vZ6exhj5Fyg', 'Judas’s Betrayal');
            add_further_link(index, 'https://www.youtube.com/watch?v=k1PTvMkEyl4', 'God’s Sovereignty and Man’s Responsibility');
            add_further_link(index, 'https://www.youtube.com/watch?v=oQQbp35PtEg', 'Hardened By The Deceitfulness of Sin');
            add_further_link(index, 'https://www.youtube.com/watch?v=Lo6b4dckj5A', 'The Way God Loves You');
            add_further_link(index, 'https://www.youtube.com/watch?v=DsdZR-joSFk', '"Love"');
        }

        function create_session_35(index) {
            add_main_video(index, "uZBtXlSUlDk");
            add_video_title(index, "Way, Truth, Life");
            add_reading(index, "John 14:1-14");

            add_open_prayer(index, "In today’s session, we will consider the new creation, the glory of heaven, and more about the character of Jesus.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Preparations - 0:25");
            add_watch_topic(index, "Eternal state - 2:22");
            add_watch_topic(index, "Way, Truth, Life - 6:56");
            add_watch_topic(index, "One with the Father - 9:54");
            add_watch_topic(index, "Greater works - 12:17");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Kingdom of God: God’s perfect rule in heaven and on earth.");
            add_watch_term(index, "Resurrection: God bringing the dead back to life.");
            add_watch_term(index, "Born again: Getting a new life from God, receiving a changed heart.");
            add_watch_term(index, "New creation: The new heaven and earth God will make.");
            add_watch_term(index, "Revelation: Truth that God shows us.");
            add_watch_term(index, "Ascension: Jesus going back up to heaven after rising from the dead.");
            add_watch_term(index, "Holy Spirit: God’s Spirit who helps and guides Christians.");
            add_watch_term(index, "Prophets: People God chose to speak his message through in the Bible.");
            add_watch_term(index, "Blasphemy: Speaking badly about God or treating him without respect.");
            add_watch_term(index, "Divinity: Being God.");

            add_meditate_question(index, "1. Why is it inconceivable that those who come to Jesus could be lost?");
            add_meditate_question(index, "2. What are the new heaven and the new earth?");
            add_meditate_question(index, "3. What is different about the new creation?");
            add_meditate_question(index, "4. What does our desire to be with God reveal about our spiritual condition?");
            add_meditate_question(index, "5. What makes hell so much worse than suffering in this life?");
            add_meditate_question(index, "6. What does it mean that Jesus is the way?");
            add_meditate_question(index, "7. What does it mean that Jesus is the truth?");
            add_meditate_question(index, "8. What does it mean that Jesus is the life?");
            add_meditate_question(index, "9. Why did John often repeat Jesus saying He was one with the Father?");
            add_meditate_question(index, "10. How could Jesus say His disciples would do greater works?");

            add_close_prayer(index, "Thank God for the promise of a world to come without pain, suffering, or sin. Ask Him to make you a citizen of that kingdom and to help you understand clearly that Jesus is the way, the truth, and the life.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=gs5VzPK8rw0', 'C.S. Lewis on Heaven and the New Earth');
            add_further_link(index, 'https://www.youtube.com/watch?v=XiOili7CB80', 'What are the New Heavens and the New Earth?');
            add_further_link(index, 'https://www.youtube.com/watch?v=P2z7lIAHkvc', 'He Will Wipe Away Every Tear');
            add_further_link(index, 'https://www.youtube.com/watch?v=C4kiExwVA9g', 'What is heaven like?');
            add_further_link(index, 'https://www.youtube.com/watch?v=V1DeAFw96Dg', 'Our Eternal Security');
            add_further_link(index, 'https://www.youtube.com/watch?v=OTS1tMC38AQ', 'What did Jesus mean when He said, “I am the way, the truth, and the life”');
            add_further_link(index, 'https://www.youtube.com/watch?v=B-60LEUZNFQ', 'Do You Want to Be Happy Forever?');
            add_further_link(index, 'https://www.youtube.com/watch?v=bhRROZWgMmc', 'Is the Hope of Heaven Beautiful or Boring?');
            add_further_link(index, 'https://www.youtube.com/watch?v=EOkIvuxKFm8', 'What did Jesus mean when He said, “I and the Father are one in John”');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=EpJhgK1yT5M', 'Heavenly Promises');
            add_further_link(index, 'https://www.youtube.com/watch?v=ZGGxVS7Wu9I', 'The Hope Of Heaven');
            add_further_link(index, 'https://www.youtube.com/watch?v=MPm-TYv9gfk', 'I Am the Way, the Truth, and the Life');
            add_further_link(index, 'https://www.youtube.com/watch?v=UCjgwh_ogrU', 'Doing the Works of Jesus and Greater Works');
        }

        function create_session_36(index) {
            add_main_video(index, "wwYiljXCGPc");
            add_video_title(index, "The Holy Spirit");
            add_reading(index, "John 14:15-31");

            add_open_prayer(index, "In today’s session, we will consider who the Holy Spirit is and what the implications are of His indwelling us.");  

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "The Helper - 0:25");
            add_watch_topic(index, "I in you - 2:34");
            add_watch_topic(index, "Fruits - 5:07");
            add_watch_topic(index, "The Spirit is God - 8:02");
            add_watch_topic(index, "A little longer - 10:55");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Substitutionary death: The belief that Jesus died in our place, taking the punishment we deserved for sin.");
            add_watch_term(index, "Helper (Paraclete): Another name for the Holy Spirit; one who comes alongside to guide, strengthen, and comfort.");
            add_watch_term(index, "Indwell: To live inside; The Holy Spirit comes to live within believers.");
            add_watch_term(index, "Holy Trinity: God is one being who exists in three persons: Father, Son (Jesus), and Holy Spirit.");
            add_watch_term(index, "Triune: Another way of saying ‘Trinity,’ meaning ‘three-in-one.’");
            add_watch_term(index, "Atonement: The work of Jesus in making peace between God and humans by paying the penalty for sin.");
            add_watch_term(index, "Merits of Christ: The benefits or results of Jesus’ perfect life and sacrifice, which are given to believers.");
            add_watch_term(index, "Sin nature: The natural tendency of humans to disobey God.");
            add_watch_term(index, "Mediator: A go-between; Jesus is the mediator who reconciles people with God.");
            add_watch_term(index, "Divine: Belonging to God, having God’s nature.");
            add_watch_term(index, "LORD: God’s personal covenant name in Hebrew, often represented as Yahweh.");
            add_watch_term(index, "Begotten: A biblical term meaning Jesus comes from the Father in a unique, eternal relationship, not created but sharing God’s essence.");
            add_watch_term(index, "Proceeds: Describes the Spirit’s eternal relationship to the Father and the Son (He ‘comes from’ both, without being created).");
            add_watch_term(index, "Essence: The fundamental nature of something; what makes it what it is.");
            add_watch_term(index, "Satan: The spiritual enemy of God and humanity; also called the devil.");
            add_watch_term(index, "Kingdom of God: God’s perfect rule in heaven and on earth.");

            add_meditate_question(index, "1. How is salvation connected to good works?");  
            add_meditate_question(index, "2. How is a Christian enabled to keep God’s law and produce good works?");  
            add_meditate_question(index, "3. What kind of love does the Father have for Christians?");  
            add_meditate_question(index, "4. What is the relationship between good works and God’s judgment?");  
            add_meditate_question(index, "5. What did Jesus mean when He spoke about a good tree and a bad tree?");  
            add_meditate_question(index, "6. What are the implications of the Spirit’s indwelling?");  
            add_meditate_question(index, "7. Who is the Holy Spirit?");  
            add_meditate_question(index, "8. How does a sinner find peace with God?");  
            add_meditate_question(index, "9. Why does Jesus say the Father is greater?");

            add_close_prayer(index, "Thank God for the promise of His Spirit. Ask Him to grant you the Spirit and enable you to produce good works. Ask Him for the peace of knowing you are right with God and loved by the Father.");  

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=2yVwKtFdJ_I', 'Saved by works?');
            add_further_link(index, 'https://www.youtube.com/watch?v=p1n214d8XQo', 'Works, Faith, and Salvation');
            add_further_link(index, 'https://www.youtube.com/watch?v=tTa3X_PWvm4', 'Will My Works Survive The Judgment?');
            add_further_link(index, 'https://www.youtube.com/watch?v=EM9pDu5Tc24', 'The Indwelling Spirit');
            add_further_link(index, 'https://www.youtube.com/watch?v=62YO-bPqq8Y', 'Is The Holy Spirit God?');
            add_further_link(index, 'https://www.youtube.com/watch?v=28HVFJttJiQ', 'The Theology of the Holy Spirit Explained and Defended');
            add_further_link(index, 'https://www.youtube.com/watch?v=aTToBMda3VE', 'How To Better Understand The Holy Trinity');
            add_further_link(index, 'https://www.youtube.com/watch?v=pjKdOB68P94', 'Why Jesus said "The Father is Greater than I"');
            add_further_link(index, 'https://www.youtube.com/watch?v=NReCXxWOZXc', 'The Father is greater than I');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=UBlZCjRzB3E', 'The Indwelling and Outflowing of the Holy Spirit');
            add_further_link(index, 'https://www.youtube.com/watch?v=lC-u9izpCBU', 'The Power of the Holy Spirit');
            add_further_link(index, 'https://www.youtube.com/watch?v=5qvW11fuGpg', 'You Will Know Them By Their Fruit');
            add_further_link(index, 'https://www.youtube.com/watch?v=vnbiJ5S0hKk', 'How Faith Produces Works');
        }

        function create_session_37(index) {
            add_main_video(index, "YcHbqkEqjqc");
            add_video_title(index, "I am the Vine");
            add_reading(index, "John 15:1-17");

            add_open_prayer(index, "In today’s session, we reflect on the final 'I AM' statement of Jesus. He uses the picture of a vine and its branches to explain our relationship with him, and how we are able to bear good fruit in our lives.");  

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Divine I AM - 0:25");
            add_watch_topic(index, "I am the vine - 2:57");
            add_watch_topic(index, "Vine dresser - 7:48");
            add_watch_topic(index, "Abiding prayer - 9:53");
            add_watch_topic(index, "No greater love - 11:58");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Divinity: The quality of being God, or having the nature of God.");  
            add_watch_term(index, "Spiritual food: Not literal food, but what nourishes the soul.");  
            add_watch_term(index, "Resurrection: Raising of the dead on the final day.");  
            add_watch_term(index, "Fruit: The visible results of faith in Jesus, shown in character (love, patience, kindness, etc.) and in actions.");  
            add_watch_term(index, "Pruning: Cutting back branches to make them grow stronger. Spiritually, God uses trials and discipline to make believers more fruitful.");  
            add_watch_term(index, "Vinedresser: The gardener who looks after the vine (in the passage, God the Father).");  
            add_watch_term(index, "Flesh: Often used in the Bible to mean human nature, especially in its weakness and sinfulness.");  
            add_watch_term(index, "Sin: Rebellion against God; disobedience to his will and failure to love him and others rightly.");  
            add_watch_term(index, "Reconciled: Restored to friendship or peace. In the Bible it means being brought back into right relationship with God.");  
            add_watch_term(index, "Grace: God’s undeserved kindness, shown in forgiving and saving sinners.");  
            add_watch_term(index, "Glory: Honor and praise due to God, or the visible display of his greatness.");


            add_meditate_question(index, "1. What do the 'I AM' statements teach us about Jesus?");  
            add_meditate_question(index, "2. Why did Jesus use the image of a vine?");  
            add_meditate_question(index, "3. How do Christians produce good works?");  
            add_meditate_question(index, "4. What does it mean to abide in the vine?");  
            add_meditate_question(index, "5. Who is the vinedresser, and what is his role?");  
            add_meditate_question(index, "6. What gift does God give Christians to fulfill his purposes?");  
            add_meditate_question(index, "7. How can we know what God requires of us?");  
            add_meditate_question(index, "8. What does the Bible describe as the greatest act of love?"); 

            add_close_prayer(index, "Thank God for Christ’s sacrifice of love and for being the true vine. Ask Him to graft you into Christ as a branch is grafted into a vine, so that you may bear much fruit for His glory.");  

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=hErJeHuIaF0', 'What are I AM statements in John?');
            add_further_link(index, 'https://www.youtube.com/watch?v=CFDbm_fGzrU', 'The Vine and the Branches');
            add_further_link(index, 'https://www.youtube.com/watch?v=0pSwB7y2z4o', 'What Does It Mean to ‘Abide in Christ’?');
            add_further_link(index, 'https://www.youtube.com/watch?v=1UuYLsDO08Y', 'How to Abide in Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=11FTk05nWhE', 'How Do You Abide in Christ?');
            add_further_link(index, 'https://www.youtube.com/watch?v=u-LvOF4BNGA', 'How Do I Find God’s Will for My Life?');
            add_further_link(index, 'https://www.youtube.com/watch?v=oK5sum-LFFA', 'John Piper - What is prayer?');
            add_further_link(index, 'https://www.youtube.com/watch?v=kTibRihsOdg', 'Love Lays Down His Life');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=iBsGdtxVpPc', 'The Vine & The Vinedresser');
            add_further_link(index, 'https://www.youtube.com/watch?v=JjSMLYQENI8', 'Unless You Believe That I Am');
            add_further_link(index, 'https://www.youtube.com/watch?v=2T44BhY2d74', 'Christ, The True Vine');
            add_further_link(index, 'https://www.youtube.com/watch?v=9wFp7ytj9g8', 'Prayer Vocalizes Our Abiding in Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=pR7FE08HjW4', 'An Everlasting Love');
        }

        function create_session_38(index) {
            add_main_video(index, "NKSPf8Tsk");
            add_video_title(index, "Hatred for God");
            add_reading(index, "John 15:18-27");

            add_open_prayer(index, "In today’s session, we reflect on the kingdoms of darkness and light, why they are at war, and what this means for us.");  

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Two kingdoms - 0:25");
            add_watch_topic(index, "A world of hate - 2:49");
            add_watch_topic(index, "Way of the Master - 5:44");
            add_watch_topic(index, "Hatred of God - 7:30");
            add_watch_topic(index, "To War - 10:15");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Kingdom of Darkness: The kingdom of Satan, marked by sin, lies, and separation from God.");  
            add_watch_term(index, "Kingdom of Light: The spiritual kingdom ruled by Jesus, marked by truth, holiness, and eternal life with God.");  
            add_watch_term(index, "Redeemed: Jesus purchasing us from the effects of sin by his death.");  
            add_watch_term(index, "Sin Nature: The natural tendency in every human being to rebel against God and do wrong.");  
            add_watch_term(index, "Born Again: A spiritual transformation by which God gives someone new life through faith in Christ.");  
            add_watch_term(index, "Gospel: The 'good news' message of Jesus’ life, death, and resurrection for the salvation of sinners.");  
            add_watch_term(index, "Unbelief: Refusing to trust in Jesus; rejecting the truth of the gospel.");  
            add_watch_term(index, "Judgment Day: The future time when God will judge all people for their response to Jesus.");  
            add_watch_term(index, "Hell: The place of eternal separation from God, reserved for Satan, demons, and those who reject Christ.");  
            add_watch_term(index, "Salvation: Being rescued from sin and its consequences, and given eternal life with God.");  
            add_watch_term(index, "The Word of God: Scripture, both Old and New Testaments, given by God to reveal truth and lead people to salvation.");  

            add_meditate_question(index, "Why must we be born again?");  
            add_meditate_question(index, "What is the source of the wickedness we see in the world?");  
            add_meditate_question(index, "Why are Christians the most persecuted people in the world?");  
            add_meditate_question(index, "Why does the world hate the light of Christ?");  
            add_meditate_question(index, "What is the Great Commission, who is it for, and why was it given?");  
            add_meditate_question(index, "Why is the sin of unbelief so serious?");  
            add_meditate_question(index, "What are the consequences of rejecting Jesus?");  
            add_meditate_question(index, "What is Satan’s chief tactic to destroy men and women?");  
            add_meditate_question(index, "What is spiritual warfare, and what weapons has God given us?");  

            add_close_prayer(index, "Thank God that his kingdom has already defeated the kingdom of darkness through the death and resurrection of Jesus Christ. Ask Him to rescue you from darkness and unbelief, to grant you salvation, and to use you to help rescue others from death and judgment.");  

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=rkBmCnW6Quo', 'People are born sinners');
            add_further_link(index, 'https://www.youtube.com/watch?v=aRMWZIdSBIQ', 'Born to Sin?');
            add_further_link(index, 'https://www.youtube.com/watch?v=sS6RVMWsdII', 'Satan Hates You');
            add_further_link(index, 'https://www.youtube.com/watch?v=VMfGPKBm5BY', 'The devil blinds unbelievers');
            add_further_link(index, 'https://www.youtube.com/watch?v=0Jac9z4qa2Q', 'How is Satan god of this world');
            add_further_link(index, 'https://www.youtube.com/watch?v=2SRkMW9dyrI', 'What is the Great Commission?');
            add_further_link(index, 'https://www.youtube.com/watch?v=PKXBdhJwTBQ', 'I Can not Repent');
            add_further_link(index, 'https://www.youtube.com/watch?v=11FtG8Nbn8Y', 'Are Our Enemies Spiritual, Human, or Both?');
            add_further_link(index, 'https://www.youtube.com/watch?v=BqcwcxoxoUo', 'The Inspiration, Canonization, and Transmission of Scripture');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=OEeiFIRrNXg', 'The Kingdom of Light Amidst the Kingdom of Darkness');
            add_further_link(index, 'https://www.youtube.com/watch?v=FuJiVLIYhfI', 'Slaves and Friends of Jesus, Part 1');
            add_further_link(index, 'https://www.youtube.com/watch?v=QV7LxPy6KKg', 'Slaves and Friends of Jesus, Part 2');
            add_further_link(index, 'https://www.youtube.com/watch?v=7fdi1D99Ung', 'The Sin of Unbelief!');
        }        

        function create_session_39(index) {
            add_main_video(index, "FAE0mUCWN5o");
            add_video_title(index, "Work of the Spirit");
            add_reading(index, "John 16:1-15");

            add_open_prayer(index, "In today’s session, we will see the means by which God keeps His people from falling away. We will also consider the work of the Holy Spirit in the lives of believers as well as unbelievers.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Falling away - 0:25");
            add_watch_topic(index, "Persecution - 3:13");
            add_watch_topic(index, "Left behind - 5:53");
            add_watch_topic(index, "Work of the Spirit - 7:56");
            add_watch_topic(index, "Many things - 10:37");
            add_watch_title(index, "Biblical Terms");
            add_watch_term("Falling away: Turning back from following Jesus, abandoning faith.");
            add_watch_term("Means: The manner in which God brings about his purposes (e.g. Scripture, prayer, fellowship).");
            add_watch_term("Sovereignty: God’s complete rule and authority over everything that happens.");
            add_watch_term("Apostate: Someone who has turned away from the true faith, even if they still claim to follow Christ.");
            add_watch_term("Martyr: A person who is killed because of their faith in Jesus.");
            add_watch_term("Vindication: Being shown or proved to be right, true, or just.");
            add_watch_term("Ascension: Jesus returning to heaven after his resurrection.");
            add_watch_term("Indwell: The Holy Spirit living inside a believer.");
            add_watch_term("Convict of sin: The Spirit making someone aware of their guilt before God and their need for forgiveness.");
            add_watch_term("Righteousness: Being in right relationship with God; moral perfection as defined by God.");
            add_watch_term("Revelation: God making himself and his truth known, especially through Scripture.");
            add_watch_term("Glorification: To show greatness, beauty, or worth of God.");
            add_watch_term("Kingdom of darkness: A biblical phrase describing Satan’s rule over sin and unbelief.");
            add_watch_term("Resurrection: Jesus (and eventually believers) being raised from the dead to life forever.");
            add_watch_term("False religions / philosophies: Belief systems not rooted in Jesus Christ, often leading people away from truth.");
            add_watch_term("Disciple: A follower or student of Jesus.");

            add_meditate_question(index, "1. How does God keep His people from falling away?");
            add_meditate_question(index, "2. Why are Christians persecuted, and why does God allow it?");
            add_meditate_question(index, "3. What does it profit a man to gain the whole world and lose his soul?");
            add_meditate_question(index, "4. Why was it better for the disciples that Jesus went to the Father?");
            add_meditate_question(index, "5. What three things does the Holy Spirit work in the lives of unbelievers?");
            add_meditate_question(index, "6. Where can we find everything God has spoken today?");

            add_close_prayer(index, "Thank God for the means of his word by which we can be saved and kept , and sending his Holy Spirit to work in us both before and after we are saved.. Ask Him to speak to you through his word and grant you the Holy Spirit to help you understand it");  

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=920R8jClXNk', 'Can a True Christian Fall Away from God?');
            add_further_link(index, 'https://www.youtube.com/watch?v=8AJ9cYbhgvQ', 'Can Christians Lose Their Salvation?');
            add_further_link(index, 'https://www.youtube.com/watch?v=hBj195oor1U', 'How Can Christians Prepare for Persecution?');
            add_further_link(index, 'https://www.youtube.com/watch?v=0obzwmMrzt0', 'Would I Be Able to Endure Persecution?');
            add_further_link(index, 'https://www.youtube.com/watch?v=KC8wjBN-Ya4', 'Save Your Life By Losing It');
            add_further_link(index, 'https://www.youtube.com/watch?v=sfik4rhm2ps', 'Has The Gospel Given You A Reason To Lose Your Life?');
            add_further_link(index, 'https://www.youtube.com/watch?v=FmaYSxu1oVE', 'Do Not Scoff at God\'s Warnings');
            add_further_link(index, 'https://www.youtube.com/watch?v=m45qpVFWYgI', 'What is the Conviction of Sin?');
            add_further_link(index, 'https://www.youtube.com/watch?v=MhGoqJRsWVw', 'Need Holy Spirit Conviction to Be Saved?');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=GBrV75GLSHw', 'Perseverance of the Saints');
            add_further_link(index, 'https://www.youtube.com/watch?v=bGsSo6UtOE0', 'Profit and Loss');
            add_further_link(index, 'https://www.youtube.com/watch?v=xqgeT26BAnE', 'How to Seek the Holy Spirit');
            add_further_link(index, 'https://www.youtube.com/watch?v=0lvGW5tw-wA', 'How to Find Gold in God’s Word');
        }
        
        function create_session_40(index) {
            add_main_video(index, "gLuzdkccocM");
            add_video_title(index, "Weeping will turn to joy");
            add_reading(index, "John 16:16-33");

            add_open_prayer(index, "In today’s session, we will see the consequences of navigating life without Jesus and reflect on the true meaning of faith.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Comfort of Scripture - 0:25");
            add_watch_topic(index, "Sorrow and Joy - 4:07");
            add_watch_topic(index, "Gift of Prayer - 6:59");
            add_watch_topic(index, "Divine access - 9:53");
            add_watch_topic(index, "Look to Jesus - 12:27");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Trial: A time of testing, suffering, or hardship allowed by God.");
            add_watch_term(index, "Paradigm: A way of seeing or understanding the world; a framework of thought.");
            add_watch_term(index, "Meditate on Scripture: To think deeply, repeat, and reflect on God’s Word in order to understand it and let it shape your heart.");
            add_watch_term(index, "Joy: Lasting gladness and delight given by God, not just temporary happiness.");
            add_watch_term(index, "Eternal: Without end; forever.");
            add_watch_term(index, "Barrier of sin: The separation between humans and God caused by disobedience.");
            add_watch_term(index, "Faith: Trusting and believing in God and His promises.");
            add_watch_term(index, "Worldview: A person’s basic beliefs about reality, life, morality, and meaning.");
            add_watch_term(index, "Logic: Reasoning according to consistent rules of thought.");
            add_watch_term(index, "Moral objectivity: The belief that right and wrong are real and not just personal opinions.");
            add_watch_term(index, "Divinity: What belongs to God; Jesus showing he is God by his wisdom and knowledge.");

            add_meditate_question(index, "1. What are the consequences of navigating life without Christ?");
            add_meditate_question(index, "2. What should we do if the Bible doesn’t fit into our understanding?");
            add_meditate_question(index, "3. Why and how should we meditate on Scripture?");
            add_meditate_question(index, "4. Why did Jesus use the analogy of childbirth?");
            add_meditate_question(index, "5. Why has God given us the gift of prayer?");
            add_meditate_question(index, "6. What does it mean to walk by faith and not by sight?");
            add_meditate_question(index, "7. What does it mean to ask in Jesus’ name?");
            add_meditate_question(index, "8. What does genuine faith consist of?");

            add_close_prayer(index, "Thank God for the Scriptures, which lead us to Jesus and guide us through this life with Him. Ask Him to grant you genuine faith in Christ and the wisdom to lay down temporary joy for eternal joy.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=R7Z6ro4-Ef4', 'Don’t Wait Until it’s Too Late!');
            add_further_link(index, 'https://www.youtube.com/watch?v=xlJE_gjk0TA', 'The Promise-Driven Life');
            add_further_link(index, 'https://www.youtube.com/watch?v=w5b7OdWGmwA', 'What Does It Mean to Meditate?');
            add_further_link(index, 'https://www.youtube.com/watch?v=6OFw_1rMUtU', 'Prayer - Ask God for anything');
            add_further_link(index, 'https://www.youtube.com/watch?v=oK5sum-LFFA', 'From Sorrow to Joy');
            add_further_link(index, 'https://www.youtube.com/watch?v=mBo5TEqpiIg', 'What does it mean to walk by faith not by sight?');
            add_further_link(index, 'https://www.youtube.com/watch?v=C0oE1oPWt-k', 'What Does It Mean to Walk by Faith?');
            add_further_link(index, 'https://www.youtube.com/watch?v=QDPSEbS54aY', 'What does it mean to pray in Jesus\' name?');
            add_further_link(index, 'https://www.youtube.com/watch?v=xuXO82T7Kpo', 'What Is Faith?');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=0mMPsRsPzfs', 'Life Without God');
            add_further_link(index, 'https://www.youtube.com/watch?v=53o665Z3ziE', 'From Sorrow to Joy');
            add_further_link(index, 'https://www.youtube.com/watch?v=IdBvaUY9VEo', 'We Walk By Faith, Not By Sight');
            add_further_link(index, 'https://www.youtube.com/watch?v=P0RNve6DG6M', 'What Faith Is');
        }

        function create_session_41(index) {
            add_main_video(index, "S2XPaWF1TgI");
            add_video_title(index, "Jesus' Prayer");
            add_reading(index, "John 17:1-26");

            add_open_prayer(index, "In today’s session, we will explore the security believers have in Christ, the importance of unity, and reflect on Jesus’ high priestly prayer for His disciples and for all future believers.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Glorification - 0:25");
            add_watch_topic(index, "Eternal life - 2:58");
            add_watch_topic(index, "Election - 5:00");
            add_watch_topic(index, "Unity - 7:35");
            add_watch_topic(index, "Protection - 10:02");
            add_watch_topic(index, "Set Apart - 12:07");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Glorification: God’s glory is the display of who God truly is—his beauty, holiness, love, power, and perfection.");
            add_watch_term(index, "Holiness: God’s perfect purity and moral perfection.");
            add_watch_term(index, "Resurrection: Jesus rising bodily from the dead.");
            add_watch_term(index, "Trinity: One God who exists eternally as three distinct persons—Father, Son, and Holy Spirit.");
            add_watch_term(index, "Modalism: The false belief that God is one person who appears in different forms (Father, Son, Spirit).");
            add_watch_term(index, "Spiritually Dead: Separated from God because of sin.");
            add_watch_term(index, "Election: God’s choice to save certain people by grace.");
            add_watch_term(index, "Denominations: Different Christian groups with distinct traditions or emphases.");
            add_watch_term(index, "Sanctification: Being made holy and set apart for God.");

            add_meditate_question(index, "Why were you—and everything else in the world—created?");
            add_meditate_question(index, "What is eternal life, and do you possess it?");
            add_meditate_question(index, "What should you do if you feel overwhelmed by everything you have learned?");
            add_meditate_question(index, "Why is God’s election such a comfort to Christians?");
            add_meditate_question(index, "What is unity, and why is it so important?");
            add_meditate_question(index, "How can we be protected from the lies of Satan?");
            add_meditate_question(index, "What does it mean that Christians are not of this world?");
            add_meditate_question(index, "Why does God keep Christians in the world?");

            add_close_prayer(index, "Thank God for creating us to enjoy Him and for rescuing us from the punishment our sins deserve. Thank Him for the protection He provides against the lies of Satan, which ultimately destroy lives. Ask God to save you so that you may truly know His love, to protect you, and to give you a desire to share this message of salvation with others.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=S-LRBZKGhe0', 'What Is God’s Glory?');
            add_further_link(index, 'https://www.youtube.com/watch?v=5QTQHQroqas', 'God\'s glory and your joy');
            add_further_link(index, 'https://www.youtube.com/shorts/t9pTqmLPCFU', 'Trinity Explained');
            add_further_link(index, 'https://www.youtube.com/watch?v=eIX-3lkKm6I', 'What is modalism?');
            add_further_link(index, 'https://www.youtube.com/watch?v=6nN6C2sknj0', 'How can I obtain eternal life?');
            add_further_link(index, 'https://www.youtube.com/watch?v=bABEqu2iTMU', 'How do you explain the doctrine of election');
            add_further_link(index, 'https://www.youtube.com/watch?v=U2XUh8shzrY', 'Unity of the church');
            add_further_link(index, 'https://www.youtube.com/watch?v=bgeHTU5OHTo', 'In the world, but not of the world');
            add_further_link(index, 'https://www.youtube.com/watch?v=MaJVoG7qNIY', 'What does it mean that Christians are not of this world?');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=nnPJbrVUrsc', 'The Glory of God in the Sight of Eternity');
            add_further_link(index, 'https://www.youtube.com/watch?v=bWeSZs41fls', 'Many are called, few are chosen');
            add_further_link(index, 'https://www.youtube.com/watch?v=Uni18vJWEoo', 'Election: Christ’s Honor and Our Blessing');
            add_further_link(index, 'https://www.youtube.com/watch?v=b-nEc71xTW0', 'The Prayer of Jesus');
        }

        function create_session_42(index) {
            add_main_video(index, "tJ43cnPDpds");
            add_video_title(index, "Arrest and Trial Part I");
            add_reading(index, "John 18:1-24");

            add_open_prayer(index, "In today’s session, we will once again look at the divinity of Jesus, His willingness to choose death so that we might live, and the failures of Peter—which remind us of our own frailties.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Gethsemane - 0:25");
            add_watch_topic(index, "Dark Path of Sin - 3:21");
            add_watch_topic(index, "I AM - 5:18");
            add_watch_topic(index, "Death Warrant - 6:51");
            add_watch_topic(index, "Before the Counsel - 9:24");
            add_watch_topic(index, "Peter's Trail - 11:19");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Synoptic: means 'seeing together'");
            add_watch_term(index, "Incarnation: God the Son taking on human flesh. Jesus is God “made flesh”");
            add_watch_term(index, "Substitution: Jesus took the punishment that sinners deserve, standing in their place.");
            add_watch_term(index, "“I AM” (Ego Eimi): The divine name of God revealed in Exodus 3:14. When Jesus uses it, He is claiming equality with God.");
            add_watch_term(index, "Glory: God’s revealed majesty, holiness, and power. Often overwhelming to human beings.");
            add_watch_term(index, "Host of Heaven: The vast number of angels under God’s command.");

            add_meditate_question(index, "What caused Jesus to sweat drops of blood in Gethsemane?");
            add_meditate_question(index, "What are the consequences of continuing in sin?");
            add_meditate_question(index, "How can we discover sin in our own lives, and what should we do when we find it?");
            add_meditate_question(index, "What is the significance of the soldiers falling to the ground when Jesus said, “I AM”?");
            add_meditate_question(index, "Why did Jesus not call for angels to defend Him?");
            add_meditate_question(index, "Are you judging Jesus by your own wisdom, or by what Scripture tells us?");
            add_meditate_question(index, "Why are all the heroes of the Bible so flawed?");

            add_close_prayer(index, "Thank God for Jesus’ willingness not to defend Himself, so that He might defend us. Thank Him for showing us both the frailty of Peter and the righteousness of Jesus, which covers all our failures. Ask God to grant you the ability to see your own sin, and the strength to turn from it to Christ.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=xcdhklj0Z1Q', 'Why did Judas betray Jesus?');
            add_further_link(index, 'https://www.youtube.com/watch?v=ed4rVdaZ-EQ', 'Why Did Jesus Choose Judas?');
            add_further_link(index, 'https://www.youtube.com/watch?v=V93wgcHJ0lo', 'How can I make my conscience tender?');
            add_further_link(index, 'https://www.youtube.com/watch?v=kh5dgNzG89Y', 'How Does Rejecting Conscience Wreck Faith?');
            add_further_link(index, 'https://www.youtube.com/watch?v=51HiUHHEihc', 'What Was in the Cup');
            add_further_link(index, 'https://www.youtube.com/shorts/iBEJ4nEVOqY', 'Why One Man’s Death Saves Millions');
            add_further_link(index, 'https://www.youtube.com/watch?v=47RH5xwdr_A', 'God\'s Strength in Weakness');
            add_further_link(index, 'https://www.youtube.com/watch?v=ua90td1JTaU', 'Strategies To Fight Sin and Temptation');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=ciJ3hNo23fQ', 'The Garden of Gethsemane');
            add_further_link(index, 'https://www.youtube.com/watch?v=2NiFxNB4Soo', 'The Betrayed Christ Protects His Own');
            add_further_link(index, 'https://www.youtube.com/watch?v=XMIyO7IrVT0', 'Jesus’ Unjust Trial');
            add_further_link(index, 'https://www.youtube.com/watch?v=JhrOFbe0190', 'Peter: A Study in Failure and Restoration');
        }

        function create_session_43(index) {
            add_main_video(index, "VoUx7V2EoM8");
            add_video_title(index, "Arrest and Trial Part II");
            add_reading(index, "John 18:25-39");

            add_open_prayer(index, "In today’s session, we will look at the importance of recognising and repenting of our sin, the prophetic fulfilment of Scripture, and the nature of the kingdom of Jesus Christ.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Peter's Denial - 0:25");
            add_watch_topic(index, "Wilful Sinning - 2:33");
            add_watch_topic(index, "Fulfilled Prophecy - 4:31");
            add_watch_topic(index, "More Fulfilment  - 7:22");
            add_watch_topic(index, "King Jesus - 8:37");
            add_watch_topic(index, "Truth - 11:21");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Repentance: A God-given change of heart and mind where we see our sin as God sees it, turn away from it, and turn toward Christ for forgiveness.");
            add_watch_term(index, "Wilful Sin: Sin committed knowingly and deliberately, without remorse. Scripture treats this as especially dangerous because it hardens the heart.");
            add_watch_term(index, "Passover: A Jewish feast remembering Israel’s rescue from slavery in Egypt, marked by the sacrifice of a lamb. It foreshadows Jesus’ death as the true “Lamb of God.”");
            add_watch_term(index, "Ritual Purity: Ceremonial uncleanness under Jewish law that temporarily prevented participation in religious observances. It did not address heart-level sin.");

            add_meditate_question(index, "How can we come to understand the seriousness of our sin?");
            add_meditate_question(index, "What is wilful sin, and why is it so dangerous?");
            add_meditate_question(index, "What is the root cause of wilful sin?");
            add_meditate_question(index, "What is the significance of Jesus being killed at Passover?");
            add_meditate_question(index, "Why is it important that you decide who Jesus is?");
            add_meditate_question(index, "What are the implications for you if Jesus is King?");
            add_meditate_question(index, "What is the significance of Jesus taking the place of Barabbas?");

            add_close_prayer(index, "Thank God for showing us our sin and for providing a sufficient sacrifice in His Son to free us from its consequences. Ask God to give you a clear view of your sinfulness and the strength to turn away from sin and turn to Christ. Ask Him to show you the reality of Christ’s kingdom and to grant you a heart that humbly submits to His rule.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=m45qpVFWYgI', 'What is the Conviction of Sin?');
            add_further_link(index, 'https://www.youtube.com/watch?v=MhGoqJRsWVw', 'Need Holy Spirit Conviction to Be Saved?');
            add_further_link(index, 'https://www.youtube.com/watch?v=1FbCcen5eek', 'Paul Washer on Conviction & Conversion');
            add_further_link(index, 'https://www.youtube.com/watch?v=UWQiFKVaWVk', 'How Does ‘Willful Sinning’ Threaten My Salvation?');
            add_further_link(index, 'https://www.youtube.com/watch?v=ZhnbxeYwwIw', 'Don\'t Play With Sin');
            add_further_link(index, 'https://www.youtube.com/watch?v=79CNv3gcdJI', 'We Need To Lay Aside Our Besetting Sins');
            add_further_link(index, 'https://www.youtube.com/watch?v=mrO9sqMpdus', 'Do You Mourn Over Sin, or the Consequences of Sin?');
            add_further_link(index, 'https://www.youtube.com/watch?v=EHATEltE3ww', 'Why did Jesus die at Passover');
            add_further_link(index, 'https://www.youtube.com/watch?v=ZeLmZr88iOA', 'Jesus is the TRUTH');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=-n1svH4_0s8', 'Peter\'s Denial: A Warning About Self-Confidence');
            add_further_link(index, 'https://www.youtube.com/watch?v=owskaFH0sME', 'Who Do You Say I Am?');
            add_further_link(index, 'https://www.youtube.com/watch?v=yBIyWEWgCPY', 'Christ Our Passover');
            add_further_link(index, 'https://www.youtube.com/watch?v=BBfcnp0dcKM', 'Who Do You Say Jesus Is?');
        }

        function create_session_44(index) {
            add_main_video(index, "LY7XQi0QCZE");
            add_video_title(index, "Arrest and Trial Part III");
            add_reading(index, "John 19:1-16");

            add_open_prayer(index, "In today’s session, we will look at the importance of recognising and repenting of our sin, the further prophetic fulfilment of Scripture, and the kingdom of Jesus Christ.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Mocking God - ");
            add_watch_topic(index, "Guiltless Christ - ");
            add_watch_topic(index, "Son of God - ");
            add_watch_topic(index, "Authority - ");
            add_watch_topic(index, "Who's your King - ");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Son of God: Jesus is not merely God’s creation or a spiritual being. He is God’s eternal Son, sharing the same nature as the Father.");
            add_watch_term(index, "Messiah: God’s promised King and Saviour, foretold in the Old Testament.");
            add_watch_term(index, "Authority: The right to rule or make decisions. Ultimate authority belongs to God.");
            add_watch_term(index, "Autonomy: The belief that we are fully in control of our own lives, independent of God.");
            add_watch_term(index, "Judgment seat: A place where legal decisions are made; symbolises final accountability before God.");
            add_watch_term(index, "Blasphemy: Claiming equality with God falsely.");

            add_meditate_question(index, "Consider the staggering truth that God Himself was whipped by wicked men.");
            add_meditate_question(index, "How great must God the Father’s love be to allow His Son to suffer so terribly for us?");
            add_meditate_question(index, "Would the soldiers have done what they did if they had known Jesus was God?");
            add_meditate_question(index, "What do you think will be going through Pilate’s mind on the day of judgment?");
            add_meditate_question(index, "Would you live the way you do now, knowing that one day you will stand before King Jesus?");
            add_meditate_question(index, "What is human autonomy, and why is it a delusion?");
            add_meditate_question(index, "What tactics does Satan use to keep you from God?");

            add_close_prayer(index, "Thank God for showing us our sin and for providing a sufficient sacrifice in His Son to free us from its consequences. Ask God to give you a clear view of your sinfulness and the strength to turn away from sin and turn to Christ. Ask Him to show you the reality of Christ’s kingdom and to grant you a heart that humbly submits to His rule.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=VeKgfUGtcI0', 'The Supremacy of Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=r5T6pkYp1xg', 'Hail King of the Jews');
            add_further_link(index, 'https://www.youtube.com/watch?v=CzwYWb4POJc', 'Face to Face with Jesus');
            add_further_link(index, 'https://www.youtube.com/watch?v=9LdOgvVGxeQ', 'Behold the God-Man');
            add_further_link(index, 'https://www.youtube.com/watch?v=Jh9cXa2rmHA', 'Can you describe the Sovereignty of God?');
            add_further_link(index, 'https://www.youtube.com/watch?v=I4-jKdYfyCQ', 'What does it mean that God is sovereign?');
            add_further_link(index, 'https://www.youtube.com/watch?v=lNGwsHKzCZI', 'Is God Sovereign over My Free Will?');
            add_further_link(index, 'https://www.youtube.com/watch?v=FmaYSxu1oVE', 'Do Not Scoff at God\'s Warnings');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=H9rKLNTNT4w', 'The Startling Servant of Jehovah');
            add_further_link(index, 'https://www.youtube.com/watch?v=sNrcw0WT9ig', 'The Servant King');
            add_further_link(index, 'https://www.youtube.com/watch?v=nm7dy_4LVVA', 'Jesus Appears Before Pilate');
            add_further_link(index, 'https://www.youtube.com/watch?v=fGGKrmUZ-hg', 'Faith That Preserves: Not Shrinking Back');
        }

        function create_session_45(index) {
            add_main_video(index, "ajeA1Z3WHdE");
            add_video_title(index, "Crucifixion");
            add_reading(index, "John 19:17-27");

            add_open_prayer(index, "In today’s session, we will examine the crucifixion and its implications for our salvation. We will consider Jesus as the coming King and reflect on His selfless love for others.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Came to Die - 0:25");
            add_watch_topic(index, "Crucifixion - 1:48");
            add_watch_topic(index, "King of the Jews - 6:40");
            add_watch_topic(index, "Prophecy Fulfilled - 9:23");
            add_watch_topic(index, "Selflessness - 12:53");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Incarnation: God the Son taking on a full human nature and entering the world as a man.");
            add_watch_term(index, "King of the Jews: A true title given to Jesus, showing He is God’s promised King.");
            add_watch_term(index, "Substitution: Jesus took the punishment we deserved in our place.");
            add_watch_term(index, "Atonement: Jesus' death on the cross paid the penalty for our sins.");
            add_watch_term(index, "Kingdom of God: God’s rule and reign over His people.");
            add_watch_term(index, "Second coming: The future return of Jesus to judge the world and establish His eternal kingdom.");

            add_meditate_question(index, "Meditate on the truth that God the Son was crucified. What does this mean?");
            add_meditate_question(index, "Why was humanity incapable of saving itself?");
            add_meditate_question(index, "What did it cost God to save us?");
            add_meditate_question(index, "What will it mean for the world when Christ returns as King?");
            add_meditate_question(index, "Why is the return of Jesus Christ a certain reality?");
            add_meditate_question(index, "What kind of person, in their greatest hour of need, thinks first of others?");
            add_meditate_question(index, "What can we learn about the character of God through the cross of Jesus?");

            add_close_prayer(index, "Thank God for sending His Son to die for us and for fulfilling the demands of the law on our behalf. Ask God for a deeper understanding of this sacrifice and for a heart that loves the God who so greatly loves sinners. Ask Him to give you an attitude like Jesus—one that considers others and seeks to serve rather than to be served.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=D19uMcrnbtk', 'Christ Crucified');
            add_further_link(index, 'https://www.youtube.com/watch?v=PinSHZcqS5Y', 'The Gospel Authors Knew Local Geography');
            add_further_link(index, 'https://www.youtube.com/watch?v=qYsBvzmdxQY', 'Evidence for the historicity of the Bible?');
            add_further_link(index, 'https://www.youtube.com/watch?v=zZ6VjVqIHyo', '5 Times Archaeology Silenced Critics');
            add_further_link(index, 'https://www.youtube.com/watch?v=sQ3xRdHJzyg', 'The Horrifying Reality of Crucifixion');
            add_further_link(index, 'https://www.youtube.com/watch?v=rqkIuY8vQqI', 'The Horror of Crucifixion');
            add_further_link(index, 'https://www.wyattgraham.com/p/was-god-crucified', 'Was God Crucified?');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=1yl--5LRbjc', 'Crucifixion: What Did Jesus Do?');
            add_further_link(index, 'https://www.youtube.com/watch?v=7un8rz8TYTc', 'The Gospel');
            add_further_link(index, 'https://www.youtube.com/watch?v=7ilEyczPr4A', 'The Second Coming: Wrath and Rescue');
            add_further_link(index, 'https://www.youtube.com/watch?v=ncbGUCMjGGA', 'The Selfless Pace of Christian Love');
        }

        function create_session_46(index) {
            add_main_video(index, "Zx6aoEqujJQ");
            add_video_title(index, "Jesus Death and Burial");
            add_reading(index, "John 19:28-42");

            add_open_prayer(index, "In today’s session, we will consider some of the implications of Jesus’ death on the cross and His burial.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Scriptures Fulfilled - ");
            add_watch_topic(index, "Eye Witness - ");
            add_watch_topic(index, "It is Finished - ");
            add_watch_topic(index, "Death - ");
            add_watch_topic(index, "Nicodemas - ");
            add_watch_topic(index, "Buried - ");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Atonement: God’s way of dealing with sin so that sinners can be forgiven and restored to a right relationship with Him. Jesus made atonement by dying in our place.");
            add_watch_term(index, "Passover: A Jewish festival remembering how God saved Israel from slavery in Egypt through the blood of a lamb. Jesus died at Passover because He is the true Passover Lamb who saves us from sin and judgment.");
            add_watch_term(index, "Tetelestai: A Greek word meaning paid in full.");
            add_watch_term(index, "Redemption: Being rescued or bought back from slavery. Jesus redeemed believers from slavery to sin by His death.");
            add_watch_term(index, "Justification: God declaring a sinner to be righteous because of faith in Jesus.");

            add_meditate_question(index, "What are the implications of Jesus’ words, “It is finished”?");
            add_meditate_question(index, "If salvation is complete, why do people still refuse to receive it?");
            add_meditate_question(index, "How did Jesus defeat Satan through His death?");
            add_meditate_question(index, "Why do those who belong to Christ not need to fear death?");
            add_meditate_question(index, "What can we learn from the life of Nicodemus?");
            add_meditate_question(index, "What are the implications of Jesus being buried in a garden tomb?");

            add_close_prayer(index, "Thank God that He nailed the record of our debt to the cross for all who trust in Him. Thank Him for conquering death and opening the door to eternal life. Ask Him to help you on your journey of faith, wherever you are, and to take away any fear of death you may have if you are a Christian. If you are not, ask that this fear would lead you to Him.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=PJ6z9uhOXEA', 'Psalm 22 is About the Crucified Jesus');
            add_further_link(index, 'https://www.youtube.com/watch?v=tirvyfSDP6E', 'Theories Related to the Resurrection');
            add_further_link(index, 'https://www.youtube.com/watch?v=a11ASw5NRUw', 'Jesus Died!');
            add_further_link(index, 'https://www.youtube.com/watch?v=2uBZlKccWZk', '4 Clues the Gospels are Eyewitness Testimony');
            add_further_link(index, 'https://www.youtube.com/watch?v=6GKNNu8Qg_I', 'What does “It is finished” mean?');
            add_further_link(index, 'https://www.youtube.com/watch?v=64mz12_PNY0', 'The Heart of the Christian Faith');
            add_further_link(index, 'https://www.youtube.com/watch?v=xc_U_jzpZro', 'Christ is the Victor!');
            add_further_link(index, 'https://www.youtube.com/watch?v=4csMHZuPlWY', 'He Delivers from the Fear of Death');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=BQDRdC0h1mM', 'Christ Died to Make Us Holy');
            add_further_link(index, 'https://www.youtube.com/watch?v=QxKRH-9IRCg', 'The Truth About Death');
            add_further_link(index, 'https://www.youtube.com/watch?v=Dt9RKNWuv5o', 'It Is Finished');
        }

        function create_session_47(index) {
            add_main_video(index, "p74Rwrztk6s");
            add_video_title(index, "Resurection Part I");
            add_reading(index, "John 20:1-10");

            add_open_prayer(index, "In today’s session, we will consider some of the implications of the resurrection of Jesus and our future life. We will also look at Old Testament prophecy pointing to Christ and to the general resurrection of the dead.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Sting of Death - 0:25");
            add_watch_topic(index, "Future Life - 2:07");
            add_watch_topic(index, "Firstfruits - 3:21");
            add_watch_topic(index, "Empty Tomb - 5:35");
            add_watch_topic(index, "Foretold - 7:51");
            add_watch_topic(index, "Call to Believe - 12:14");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Resurrection: Rising from the dead in a real, physical body.");
            add_watch_term(index, "Firstfruits: The first part of a harvest, offered to God, guaranteeing more to come. Jesus’ resurrection is called “the firstfruits” because His rising guarantees that believers will also be raised.");
            add_watch_term(index, "Passover: A Jewish feast remembering God saving Israel from slavery through the blood of a lamb.");
            add_watch_term(index, "Sabbath: A day of rest commanded by God. Jesus rested in the tomb on the Sabbath, showing His saving work was complete.");
            add_watch_term(index, "Messiah: God’s promised Savior and King.");
            add_watch_term(index, "Materialism: The belief that only physical matter exists.");
            add_watch_term(index, "Last Day / General Resurrection: The future time when God will raise all people from the dead. Believers will rise to eternal life; unbelievers to judgment.");

            add_meditate_question(index, "Why is Christianity unique with regard to the resurrection?");
            add_meditate_question(index, "Why is the Christian hope of resurrection better than what other religions propose?");
            add_meditate_question(index, "What do the feasts of Passover, Firstfruits, and the Sabbath teach us about the resurrection?");
            add_meditate_question(index, "Why is resurrection likely in a world where God exists?");
            add_meditate_question(index, "Compare the resurrection of the righteous and the unrighteous.");
            add_meditate_question(index, "Why should you believe in the resurrection, and what assurances can you have?")

            add_close_prayer(index, "Thank God for confronting death, defeating it, and granting resurrection life to all who trust in Him. Ask Him to help you experience the life-giving power of Jesus Christ and to grant you the sure hope of resurrection life.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://faculty.som.yale.edu/jameschoi/whychrist/', 'Why I am a Christian');
            add_further_link(index, 'https://www.youtube.com/watch?v=bbsfqB5ngvc', 'Resurrection of Jesus Christ is important');
            add_further_link(index, 'https://www.youtube.com/watch?v=-ErnJF_nwBk&list=PL1mr9ZTZb3TUYymBPce08oyuhnHLLkR_B', 'Ressurection Theories Playlist');
            add_further_link(index, 'https://www.youtube.com/watch?v=wWhIVFJ4xUo', 'Five Resurrection Facts That Occurred by 36 A.D.');
            add_further_link(index, 'https://www.youtube.com/shorts/wk90Rh4TGeo', 'Short - Why Don\'t Some People Believe?');
            add_further_link(index, 'https://www.youtube.com/watch?v=wM0IKLv7KrE', 'Quantum Physics Debunks Materialism');
            add_further_link(index, 'https://www.youtube.com/watch?v=nJbHFw2Hksc', 'What is the Second Coming of Jesus Christ?');
            add_further_link(index, 'https://www.youtube.com/watch?v=ZaGrKLGaoZs', 'The secret to knowing God');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=2Ugjpi9z9FM', 'The Order of the Resurrection');
            add_further_link(index, 'https://www.youtube.com/watch?v=QBUuFqj46nY', 'The Resurrection Body');
            add_further_link(index, 'https://www.youtube.com/watch?v=izB1852Hw04', 'All Things New - The Return of Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=7ilEyczPr4A', 'The Second Coming: Wrath and Rescue');
        }

        function create_session_48(index) {
            add_main_video(index, "2OODIgVYC4Y");
            add_video_title(index, "Resurection Part II");
            add_reading(index, "John 20:11-31");

            add_open_prayer(index, "In today’s session, we will consider Jesus’ appearances to Mary and to His disciples, and how He relieved the doubts of Thomas.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Who you Seeking? - 0:25");
            add_watch_topic(index, "First Evangelist - 2:31");
            add_watch_topic(index, "More Evidence - 4:21");
            add_watch_topic(index, "Appearance - 6:53");
            add_watch_topic(index, "Doubt - 9:31");
            add_watch_topic(index, "Purpose - 11:47");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Resurrection: Rising from the dead in a real, physical body.");
            add_watch_term(index, "Incarnation: God the Son taking on a full human nature and entering the world as a man.");
            add_watch_term(index, "Evangelist: Someone who shares the good news (gospel) about Jesus.");

            add_meditate_question(index, "Why did people either love or hate Jesus?");
            add_meditate_question(index, "Why would the disciples include a woman’s testimony if the account were made up?");
            add_meditate_question(index, "What other features of the Bible suggest its authenticity?");
            add_meditate_question(index, "Why do people today follow dead men instead of following the risen Lord?");
            add_meditate_question(index, "What comfort does it bring to know there is a resurrection of the body?");
            add_meditate_question(index, "Meditate on the fact that Jesus’ wounds will be visible for all eternity.");
            add_meditate_question(index, "What are the benefits of peace with yourself, with others, and with God?");
            add_meditate_question(index, "How can you overcome doubt?");

            add_close_prayer(index, "Thank God for the gentleness and kindness with which He treated those He loved, and thank Him for the glorious future and resurrection bodies promised to all who trust in Him. Ask Him to help you overcome fear and doubt, and to trust Him fully with your life.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=WoSOoqSRPvg', '50 Years Studying the Resurrection');
            add_further_link(index, 'https://www.youtube.com/watch?v=mUjodEabN08', 'Epic Resurrection Q & A!');
            add_further_link(index, 'https://www.youtube.com/watch?v=J8rNitDXO1A', 'From onlyfans to Jesus');
            add_further_link(index, 'https://www.youtube.com/shorts/hiidvUMtDOQ', '“My Lord and my God!”');
            add_further_link(index, 'https://www.youtube.com/watch?v=NQmwg96Wr5g', 'Job and the Resurrection of the Body');
            add_further_link(index, 'https://www.youtube.com/watch?v=LhZ1wghaEcw', 'Why Must Our Bodies Get Resurrected?');
            add_further_link(index, 'https://www.youtube.com/watch?v=jk9d7ybeviY', 'How do I make Jesus Lord of my life?');
            add_further_link(index, 'https://www.youtube.com/watch?v=eakw62uWGTo', 'Perfect Peace for Anxious Souls');
            add_further_link(index, 'https://www.youtube.com/watch?v=4ZmE6m-wiG8', 'What Does It Mean to Have Peace with God?');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=gIgFriRkJNs', 'Seek the Lord While He May Be Found');
            add_further_link(index, 'https://www.youtube.com/watch?v=H_6fF4KneLo', 'How Doubting Thomas Finds Faith');
            add_further_link(index, 'https://www.youtube.com/watch?v=E8jY6wJ0gwQ', 'The Cost of Not Following Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=XSQ3s2oF-ns', 'The Uniqueness of Our Resurrection Bodies');
        }

        function create_session_49(index) {
            add_main_video(index, "");
            add_video_title(index, "Surrender");
            add_reading(index, "John 21:1-25");

            add_open_prayer(index, "In today’s session, we will consider Jesus’ kindness and restoration of Peter. We will see that our futures are in God’s hands and be encouraged once again to trust in Christ.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "Another Miracle - 0:25");
            add_watch_topic(index, "Unbelievable - 2:04");
            add_watch_topic(index, "Multiple Appearences - 3:17");
            add_watch_topic(index, "Peter's Affirmation - 5:06");
            add_watch_topic(index, "The Future - 8:28");
            add_watch_topic(index, "True Account - 11:22");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "Resurrection: Rising from the dead in a real, physical body.");
            add_watch_term(index, "Ascension: Jesus returning bodily to heaven after His resurrection, where He reigns as Lord.");
            add_watch_term(index, "Repentance: Turning away from sin and turning back to God with humility and sorrow.");
            add_watch_term(index, "Grace: God's unmerited favor and love toward humanity.");
            add_watch_term(index, "Faith: Trusting in God's promises and His Word.");
            add_watch_term(index, "Apostles: The twelve disciples chosen by Jesus to be His closest followers and to spread His teachings.");
            add_watch_term(index, "Martyr: Someone who is killed because they refuse to deny Jesus.");
            add_watch_term(index, "Providence: God's sovereign care and guidance over all creation.");

            add_meditate_question(index, "Is the resurrection really surprising in a world where a supernatural God exists?");
            add_meditate_question(index, "What explanation can there be for over 500 people believing they had seen Jesus alive?");
            add_meditate_question(index, "Is it possible that we have overestimated our goodness and underestimated our sin?");
            add_meditate_question(index, "What is the right response to our sin, and what does God require of us?");
            add_meditate_question(index, "Could we, like Jesus, so readily forgive and trust someone who had rejected us?");
            add_meditate_question(index, "Meditate on God’s immense love for us in light of our weak love for Him.");
            add_meditate_question(index, "Are you willing to give your life for Christ, and do you believe He can give you the strength you need?");
            add_meditate_question(index, "Why is Jesus considered the most important person in human history?");

            add_close_prayer(index, "Thank God that forgiveness and reconciliation are available through Jesus Christ. Ask God to grant you the confidence to trust Jesus with your life and the willingness to place it completely into His hands.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=kWSG5okmUr8', 'Evidence for the Resurrection of Jesus');
            add_further_link(index, 'https://www.youtube.com/watch?v=Zg3jbCtIEcQ', 'Loving God');
            add_further_link(index, 'https://www.youtube.com/watch?v=PZCErpzLO1E', 'God Loves A Broken Heart!');
            add_further_link(index, 'https://www.youtube.com/watch?v=5q37CoOMVWs', 'Why did Jesus ask Peter “Do you love me?” three times?');
            add_further_link(index, 'https://www.youtube.com/watch?v=xk6oCuk7vWg', 'Psychologist Gives Powerful Evidence For The Resurrection');
            add_further_link(index, 'https://www.youtube.com/watch?v=gbks-45i4kY', 'What did Jesus mean when He said, “Take up your cross and follow Me”?');
            add_further_link(index, 'https://www.youtube.com/watch?v=MvFfJTFCZSM', 'Deny Yourself and Take Up Your Cross?');
            add_further_link(index, 'https://www.youtube.com/watch?v=pAVytaW3Zlc', 'How Do I Find a Good Church?');
            add_further_link(index, 'https://www.youtube.com/watch?v=fOCu3hfHl08', 'Living In Light Of Eternity');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=JhrOFbe0190', 'Peter: A Study in Failure and Restoration');
            add_further_link(index, 'https://www.youtube.com/watch?v=ugJ4kR7kCvk', 'Peter, Do You Love Me?');
            add_further_link(index, 'https://www.youtube.com/watch?v=ZGDcw8RUowg', 'A Broken and Contrite Heart God Will Not Despise');
            add_further_link(index, 'https://www.youtube.com/watch?v=sGAPIlA9m-Q', 'Take up Your Cross');
            add_further_link(index, 'https://www.youtube.com/watch?v=1ddPHTceuvU', 'What is Repentance?');
        }

        function create_session_50(index) {
            add_main_video(index, "OounyEmwgK4");
            add_video_title(index, "Summary");
            add_reading(index, "John 3:1-21");

            add_open_prayer(index, "In today’s session, we will review the main points of what we have learned, focusing on the work the Father has accomplished through the Son to redeem humanity and rescue us from death and judgment.");

            add_watch_title(index, "Chapters");
            add_watch_topic(index, "God - 0:25");
            add_watch_topic(index, "Man - 1:57");
            add_watch_topic(index, "Redemption - 4:49");
            add_watch_topic(index, "The Cross - 6:23");
            add_watch_topic(index, "Resurrection - 8:02");
            add_watch_topic(index, "Gospel Call - 9:29");
            add_watch_title(index, "Biblical Terms");
            add_watch_term(index, "The Word: The Word is God, one of the three divine persons of the Trinity who would take on human nature as Jesus Christ.");
            add_watch_term(index, "Redemption: Being rescued or bought back from slavery. Jesus redeemed believers from slavery to sin by His death.");
            add_watch_term(index, "Incarnation: God the Son became fully human while remaining fully God.");
            add_watch_term(index, "Atonement: Jesus’ death made peace between God and sinners.");
            add_watch_term(index, "Imputed Righteousness: God credits Jesus’ perfect life to believers as if it were theirs.");
            add_watch_term(index, "Justification: God declares sinners forgiven and right with Him because of Jesus.");
            add_watch_term(index, "Condemnation: Being guilty before God and facing judgment because of sin.");

            add_meditate_question(index, "Meditate on the incredible truth of God as Trinity.");
            add_meditate_question(index, "What does it mean to be a slave to sin, and what are the implications?");
            add_meditate_question(index, "Meditate on God the Son becoming a man inorder to rescue us.");
            add_meditate_question(index, "Consider the physical and spiritual agonies of the cross and the cost of our salvation.");
            add_meditate_question(index, "Consider the love of God in light of what He has done for us.");
            add_meditate_question(index, "Why was the resurrection necessary?");
            add_meditate_question(index, "Why can the things of this world never satisfy the human soul?");
            add_meditate_question(index, "What must you do to be saved?");
            add_meditate_question(index, "Do you possess this salvation? How can you be sure?");

            add_close_prayer(index, "Thank God for all He has done in Christ Jesus, for choosing you to hear this good news, and for giving you the desire to persevere to the end. Ask Him to grant you faith to believe, strength to live out the Christian life, and a heart that truly loves God.");

            add_further_title(index, 'Links to Further Study');
            add_further_link(index, 'https://www.youtube.com/watch?v=JaFRMaqHAdY', 'The Gospel in 6 Minutes');
            add_further_link(index, 'https://www.youtube.com/watch?v=0G2S5ziDcO0', 'The Trinity Explained');
            add_further_link(index, 'https://www.youtube.com/watch?v=oXEgbM2tSXs', 'How God Became a Man to Save Humanity!');
            add_further_link(index, 'https://www.youtube.com/watch?v=DieWtjcS5uo', 'The Fall of Man');
            add_further_link(index, 'https://www.youtube.com/watch?v=SL8mJQ39zjw', 'The Power and Message of the Cross');
            add_further_link(index, 'https://www.youtube.com/watch?v=7JpLwD-igQ4', 'The Power of Jesus\' Resurrection!');
            add_further_link(index, 'https://www.youtube.com/watch?v=Hr3PkGXYRvI', 'The Resurrection of Christ');
            add_further_title(index, 'Links to Helpful Sermons');
            add_further_link(index, 'https://www.youtube.com/watch?v=dT0w4w4qI3s', 'What is the Gospel?');
            add_further_link(index, 'https://www.youtube.com/watch?v=oAslP8N1z4Y', 'The Character of God in the Cross of Christ');
            add_further_link(index, 'https://www.youtube.com/watch?v=nDQC45_RA2c', 'Ten Shekels And A Shirt');
            add_further_link(index, 'https://www.youtube.com/watch?v=tMKqbGuG0NY', 'Warning to professing Christians');
            add_further_link(index, 'https://www.youtube.com/watch?v=3vmvZIAGKJo', 'Sinners in the Hands of an Angry God');
        }

    });


});

var open_prayer_array = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
var watch_array = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
var meditate_array = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
var close_prayer_array = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
var further_array = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
var video_src_array = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
var video_title_array = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
var read_array = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
