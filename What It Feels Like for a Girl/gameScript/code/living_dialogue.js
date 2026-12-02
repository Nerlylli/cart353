const livingDialogues = [
    {
        speaker: "ME",
        text: "*I slowly walk into the living room*"
    },

    // // MOM AND DAD
    // {
    //     speaker: "DAD",
    //     text: "Are you insane?"
    // },
    // {
    //     speaker: "MOM",
    //     text: "I’m the one that’s insane? You drive me f*ck*ng crazy! You don’t do sh*t around the house. I do everything and that’s how you repay me?"
    // },
    // {
    //     speaker: "DAD",
    //     text: "See ? That’s what I don’t like about you."
    // },
    // {
    //     speaker: "MOM",
    //     text: "Here we go!"
    // },
    // {
    //     speaker: "DAD",
    //     text: "No, really! You only do good deeds so you can use it against other people. I’m tired, Gladys."
    // },

    // {
    //     speaker: "MOM",
    //     text: "I'm tired too, Alix."
    // },
    // {
    //     speaker: "DAD",
    //     text: "*STORMS OUT*"
    // },
    // {
    //     speaker: "MOM",
    //     text: "Alix, stop! Don't leave! I'm sorry."
    // },
    // {
    //     speaker: "MOM",
    //     text: "*sighs*"
    // },

    // // MOM AND ME
    // {
    //     speaker: "ME",
    //     text: "What's going on?"
    // },
    // {
    //     speaker: "MOM",
    //     text: "Oh, sweetie... Did we wake you up?"
    // },
    // {
    //     speaker: "ME",
    //     text: "Kinda... But, it's okay."
    // },
    // {
    //     speaker: "ME",
    //     text: "What were you guys arguing about?"
    // },
    // {
    //     speaker: "MOM",
    //     text: "I did all the dishes last night, when I woke up the sink was full of dirty bowls. ."
    // },
    // {
    //     speaker: "ME",
    //     text: "Oh, that sucks..."
    // },
    // {
    //     speaker: "ME",
    //     text: "I thought it was about dad cheating on you…"
    // },
    // {
    //     speaker: "MOM",
    //     text: "No... We haven't talked about that yet."
    // },
    // {
    //     speaker: "ME",
    //     text: "What? Does he know you know, at least?"
    // },
    // {
    //     speaker: "MOM",
    //     text: "No. I haven't brought it up to him at all."
    // },
    // {
    //     speaker: "ME",
    //     text: "What the f*ck, mom!"
    // },
    // {
    //     speaker: "MOM",
    //     text: "HEY! LANGUAGE!"
    // },
    // {
    //     speaker: "ME",
    //     text: "Are you serious? You’re just gonna let him."
    // },
    // {
    //     speaker: "MOM",
    //     text: "What else do you want me to do?"
    // },
    // {
    //     speaker: "ME",
    //     text: "I mean, you told me it wasn’t the first time it’s happened. You’re just gonna move on? You're gonna wash dad's dishes while he's out with other women."
    // },
    // {
    //     speaker: "MOM",
    //     text: "That’s just what it means to be a wife, sweetie."
    // },
    // {
    //     speaker: "ME",
    //     text: "Being a wife is to be cheated on?"
    // },
    // {
    //     speaker: "MOM",
    //     text: "To be a wife is to serve and suffer."
    // },
    // {
    //     speaker: "ME",
    //     text: "Huh..."
    // },
    // {
    //     speaker: "MOM",
    //     text: "You’ll understand when you grow up."
    // },
    // {
    //     speaker: "ME",
    //     text: "No, I won’t, because I’ll make sure not to end up like you."
    // },
    // {
    //     speaker: "MOM",
    //     text: "That’s cruel. "
    // },
    // {
    //     speaker: "ME",
    //     text: "But that’s how I feel. "
    // },
    // {
    //     speaker: "MOM",
    //     text: "You know, growing up, I thought the same. My dad was never home, he left my mom to raise three kids on her own, had a bunch of kids with different women."
    // },
    // {
    //     speaker: "ME",
    //     text: "I know. You always tell me this story."
    // },
    // {
    //     speaker: "MOM",
    //     text: "I told myself; I won’t be a single woman. Never. I won’t allow my man to walk away from me. I will not let my children grow up without a father. I’m doing all of this for you. It’s all for you."
    // },
    // {
    //     speaker: "",
    //     text: "*SILENCE*"
    // },
    // {
    //     speaker: "ME",
    //     text: "I’m not asking that of you, though. And I keep on telling you to stand up for yourself, so why do you keep insisting that you’re doing it for me?"
    // },
    // {
    //     speaker: "MOM",
    //     text: "Because I also made a promise to love your dad unconditionally for better and for worse, till death do us part. "
    // },
    // {
    //     speaker: "ME",
    //     text: "Aren’t you also supposed to promise faithfulness? Did dad skip that part during his vows?"
    // },
    // {
    //     speaker: "MOM",
    //     text: "Your sarcasm amuses no one but yourself."
    // },
    // {
    //     speaker: "ME",
    //     text: "I’m serious!"
    // },
    // {
    //     speaker: "MOM",
    //     text: "Falling in love with a man is a gamble. You either get the fortune, or you’re doomed for the rest of your life."
    // },
    // {
    //     speaker: "ME",
    //     text: "It doesn’t need to be for the rest of your life."
    // },
    // {
    //     speaker: "MOM",
    //     text: "This conversation is over!"
    // },
    // {
    //     speaker: "ME",
    //     text: "But mom!"
    // },
    // {
    //     speaker: "MOM",
    //     text: "No. I’m done talking about this with you! You always think you’re so much smarter than everyone else around you."
    // },
    // {
    //     speaker: "ME",
    //     text: "That’s not true, I just feel bad."
    // },
    // {
    //     speaker: "MOM",
    //     text: "So you pity me?"
    // },
    // {
    //     speaker: "ME",
    //     text: "Oh. My. Gawd."
    // },
    // {
    //     speaker: "ME",
    //     text: "Just listen to me."
    // },
    // {
    //     speaker: "ME",
    //     text: "This does not need to be your faith. "
    // },
    // {
    //     speaker: "ME",
    //     text: "You can choose to leave."
    // },
    // {
    //     speaker: "ME",
    //     text: "You can choose to reject this life. "
    // },
    // {
    //     speaker: "MOM",
    //     text: "Just wait until you fall in love, you won’t be so quick to criticize me anymore."
    // },

    // {
    //     speaker: "ME",
    //     text: "I’m not falling in love with someone like dad, so I'll think I'll be fine."
    // },
    // {
    //     speaker: "MOM",
    //     text: "*ROLLS EYES*"
    // },
    {
        speaker: "NARRATOR",
        text: "A BATTLE WILL START."
    },
    {
        speaker: "NARRATOR",
        text: "USE THE DIARY ENTRIES TO WIN THE BATTLE."
    },
    {
        speaker: "NARRATOR",
        text: "THE CHOICES YOU MAKE WILL IMPACT YOUR FAITH."
    },



]
