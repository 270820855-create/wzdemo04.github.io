
import { Language, PetSkinId } from '../types';

export const TRANSLATIONS = {
  'zh-CN': {
    app: {
      title: '无名',
      subtitle: '次元',
      dashboard: '仪表盘',
      items: '项',
      noResults: '未找到结果...',
      addNew: '添加新项',
      setup: '设置'
    },
    menu: {
      title: '菜单',
      arcade: '街机',
      partner: '伙伴'
    },
    category: {
      ALL: '全部',
      AI: 'AI',
      DESIGN: '艺术',
      FRONTEND: '代码',
      MEDIA: '娱乐',
      TOOLS: '工具',
      GAME: '街机'
    },
    search: {
      placeholder: '搜索 {engine} 或筛选...',
      go: '走起!'
    },
    modal: {
      newLink: '新建链接',
      title: '标题',
      url: '网址',
      icon: '图标',
      color: '颜色',
      create: '创建!',
      cancel: '取消'
    },
    settings: {
      title: '系统设置',
      export: '导出数据',
      import: '导入数据',
      reset: '重置系统',
      petSize: '人物模型大小',
      language: '语言 (LANGUAGE)'
    },
    petUI: {
      feed: '喂食',
      play: '玩耍',
      heal: '治疗',
      stats: {
        hunger: '饥饿',
        mood: '心情',
        health: '健康',
        level: 'Lv.'
      }
    },
    pet: {
      'girl-white': {
        idle: ["真无聊... 炸点什么吧？", "我不疯，只是有点... 有创意！", "你看见我的枪了吗？", "嘘... 它们在跟我说话。", "嘿！看这里！"],
        surprised: ["哇哦！你认真的？", "什么鬼？！"],
        happy: ["太棒了！哈哈哈哈！", "完美！爆炸！"],
        love: ["你这人还不错。", "❤️"],
        sleep: ["没电了...", "Zzz... 别吵..."],
        angry: ["别碰我！", "烦死了！走开！💢"],
        feed: ["终于有吃的了！", "有火药味的吗？", "吧唧吧唧... 味道一般。"],
        play: ["来追我啊！", "炸飞他们！", "哈哈哈哈！好玩！"],
        heal: ["啧，苦死了。", "我还不需要修理！", "状态恢复。"],
        levelup: ["力量涌上来了！", "哈哈！更强了！", "升级了！谁想试试？"],
        lowHunger: ["喂！我要饿死了！", "如果你不喂我，我就吃掉界面！"],
        lowMood: ["好无聊... 想搞破坏...", "别无视我！"],
        lowHealth: ["痛痛痛...", "我需要修理...", "可恶..."]
      },
      'girl-pink': {
        idle: ["要来点魔法吗？✨", "别一直盯着我看啦...", "今天的运势是大吉哦！", "我想吃草莓蛋糕~"],
        surprised: ["诶？！", "真的假的？！"],
        happy: ["好耶！✨", "最喜欢这个了！", "Magic~!"],
        love: ["最喜欢你了！❤️", "啾~"],
        sleep: ["呼... 呼...", "好梦..."],
        angry: ["不要！", "笨蛋！💢"],
        feed: ["哇！看起来很好吃！", "是草莓味的吗？", "谢谢主人！✨"],
        play: ["变个魔术给你看！", "转圈圈~", "好开心！"],
        heal: ["痛痛飞走啦~", "治愈魔法！", "感觉好多了。"],
        levelup: ["叮咚！升级啦！✨", "学会新魔法了！", "我有在变强哦！"],
        lowHunger: ["肚子咕咕叫了...", "想吃甜点..."],
        lowMood: ["叹气...", "没人陪我玩吗？"],
        lowHealth: ["呜呜... 难受...", "救命..."]
      },
      'cat-orange': {
        idle: ["喵...", "呼噜... 呼噜...", "（盯着你看）", "（伸懒腰）"],
        surprised: ["哈？！（炸毛）", "喵嗷！"],
        happy: ["呼噜呼噜~", "喵~（蹭蹭）"],
        love: ["喵~ ❤️", "（舔手）"],
        sleep: ["Zzz...", "（缩成一团）"],
        angry: ["哈——！", "（咬你一口）"],
        feed: ["喵！(嚼嚼)", "呼噜... (好吃)", "鱼？"],
        play: ["喵！(飞扑)", "（追尾巴）", "嗖——！"],
        heal: ["喵... (舔毛)", "呼噜..."],
        levelup: ["吼——！(其实是喵)", "大猫能量！", "喵喵喵！(升级)"],
        lowHunger: ["喵... (虚弱)", "喵！！！(饭！)"],
        lowMood: ["... (尾巴拍打)", "喵..."],
        lowHealth: ["哈...", "（躲在角落）"]
      }
    }
  },
  'en-US': {
    app: {
      title: 'UNKNOWN',
      subtitle: 'DIMENSION',
      dashboard: 'DASHBOARD',
      items: 'ITEMS',
      noResults: 'NO RESULTS FOUND...',
      addNew: 'ADD NEW',
      setup: 'SETUP'
    },
    menu: {
      title: 'MENU',
      arcade: 'ARCADE',
      partner: 'PARTNER'
    },
    category: {
      ALL: 'ALL',
      AI: 'AI',
      DESIGN: 'ART',
      FRONTEND: 'CODE',
      MEDIA: 'MEDIA',
      TOOLS: 'TOOLS',
      GAME: 'GAMES'
    },
    search: {
      placeholder: 'SEARCH {engine} OR FILTER...',
      go: 'GO!'
    },
    modal: {
      newLink: 'NEW LINK',
      title: 'TITLE',
      url: 'URL',
      icon: 'ICON',
      color: 'COLOR',
      create: 'CREATE!',
      cancel: 'CANCEL'
    },
    settings: {
      title: 'SYSTEM CONFIG',
      export: 'EXPORT DATA',
      import: 'IMPORT DATA',
      reset: 'RESET SYSTEM',
      petSize: 'PET SIZE',
      language: 'LANGUAGE'
    },
    petUI: {
      feed: 'FEED',
      play: 'PLAY',
      heal: 'HEAL',
      stats: {
        hunger: 'HUNGER',
        mood: 'MOOD',
        health: 'HEALTH',
        level: 'Lv.'
      }
    },
    pet: {
      'girl-white': {
        idle: ["Boring... Let's blow something up!", "I'm not crazy, just creative!", "Seen my gun?", "Shh... they're talking to me.", "Hey! Look here!"],
        surprised: ["Whoa! Seriously?", "What the heck?!"],
        happy: ["Awesome! Hahahaha!", "Perfect! Kaboom!"],
        love: ["You're not so bad.", "❤️"],
        sleep: ["Out of battery...", "Zzz..."],
        angry: ["Don't touch!", "Go away! 💢"],
        feed: ["Finally! Food!", "Got explosives with this?", "Nom nom... needs gunpowder."],
        play: ["Let's blow it up!", "Faster!", "Hahahaha!"],
        heal: ["Ugh, medicine.", "Stable. Boring.", "Patching up."],
        levelup: ["Power overwhelming!", "Level up! Chaos time!", "I'm stronger!"],
        lowHunger: ["Feed me or I eat the UI.", "Starving here!"],
        lowMood: ["Booooring.", "Entertain me!"],
        lowHealth: ["Ouch...", "I'm leaking...", "System error..."]
      },
      'girl-pink': {
        idle: ["Want some magic? ✨", "Don't stare...", "Lucky day today!", "I want strawberry cake~"],
        surprised: ["Eh?!", "For real?!"],
        happy: ["Yay! ✨", "Love this!", "Magic~!"],
        love: ["Love you! ❤️", "Chu~"],
        sleep: ["Zzz...", "Sweet dreams..."],
        angry: ["No!", "Idiot! 💢"],
        feed: ["Yummy! Strawberry flavor?", "Thanks master!", "Sweet!"],
        play: ["Magic spark!", "Teehee!", "Let's dance!"],
        heal: ["Healing magic!", "Feeling better~", "Sparkles returned!"],
        levelup: ["Level Up! ✨", "New magic learned!", "I'm growing!"],
        lowHunger: ["Tummy rumbling...", "Cake please?"],
        lowMood: ["Sigh...", "Play with me..."],
        lowHealth: ["I don't feel good...", "Help..."]
      },
      'cat-orange': {
        idle: ["Meow...", "Purr...", "(Stares at you)", "(Stretches)"],
        surprised: ["Hah?!", "Meow!"],
        happy: ["Purr~", "Meow~"],
        love: ["Meow~ ❤️", "(Licks hand)"],
        sleep: ["Zzz...", "(Curled up)"],
        angry: ["Hiss!", "(Bites)"],
        feed: ["Meow! (Munch)", "Purr... (Tasty)", "Fish?"],
        play: ["Meow! (Chase)", "(Pounce)", "Zoomies!"],
        heal: ["Meow... (Lick)", "Purr..."],
        levelup: ["ROAR! (Just kidding)", "Big Cat Energy!", "Level Up Meow!"],
        lowHunger: ["Meow? (Food?)", "MEOW! (Hungry!)"],
        lowMood: ["... (Flicks tail)", "Meow..."],
        lowHealth: ["Hiss...", "(Limps)"]
      }
    }
  },
  'ja-JP': {
    app: {
      title: '無名',
      subtitle: '次元',
      dashboard: 'ダッシュボード',
      items: '項目',
      noResults: '結果が見つかりません...',
      addNew: '追加',
      setup: '設定'
    },
    menu: {
      title: 'メニュー',
      arcade: 'アーケード',
      partner: 'パートナー'
    },
    category: {
      ALL: 'すべて',
      AI: 'AI',
      DESIGN: '芸術',
      FRONTEND: 'コード',
      MEDIA: '娯楽',
      TOOLS: 'ツール',
      GAME: 'ゲーム'
    },
    search: {
      placeholder: '{engine} で検索、またはフィルタ...',
      go: '検索!'
    },
    modal: {
      newLink: 'リンク追加',
      title: 'タイトル',
      url: 'URL',
      icon: 'アイコン',
      color: '色',
      create: '作成!',
      cancel: 'キャンセル'
    },
    settings: {
      title: 'システム設定',
      export: 'データ出力',
      import: 'データ取込',
      reset: '初期化',
      petSize: 'モデルサイズ',
      language: '言語 (LANGUAGE)'
    },
    petUI: {
      feed: '食事',
      play: '遊ぶ',
      heal: '治療',
      stats: {
        hunger: '空腹',
        mood: '気分',
        health: '健康',
        level: 'Lv.'
      }
    },
    pet: {
      'girl-white': {
        idle: ["退屈... 何か爆破しよう？", "狂ってないわ、創造的なだけ！", "私の銃、見た？", "シーッ... 声が聞こえるの。", "ねえ！こっち！"],
        surprised: ["うわっ！マジで？", "何これ？！"],
        happy: ["最高！アハハハ！", "完璧！ドカン！"],
        love: ["悪くないわね。", "❤️"],
        sleep: ["電池切れ...", "Zzz..."],
        angry: ["触らないで！", "あっち行って！💢"],
        feed: ["やっと食料！", "火薬の味は？", "モグモグ..."],
        play: ["爆破しようぜ！", "もっと速く！", "アハハハ！"],
        heal: ["チッ、薬か。", "修理完了。", "悪くない。"],
        levelup: ["力が溢れる！", "レベルアップ！暴れるぞ！", "もっと強くなった！"],
        lowHunger: ["おい！餓死する！", "インターフェース食べるぞ！"],
        lowMood: ["退屈だ...", "楽しませてよ！"],
        lowHealth: ["痛い...", "故障中...", "クソッ..."]
      },
      'girl-pink': {
        idle: ["魔法はいかが？✨", "ジロジロ見ないで...", "今日は大吉だよ！", "イチゴケーキ食べたいな~"],
        surprised: ["えっ？！", "嘘でしょ？！"],
        happy: ["やった！✨", "これ大好き！", "マジック~!"],
        love: ["大好き！❤️", "チュッ~"],
        sleep: ["Zzz...", "いい夢を..."],
        angry: ["やだ！", "バカ！💢"],
        feed: ["わあ！美味しそう！", "イチゴ味？", "ありがとう！✨"],
        play: ["マジックショー！", "くるくる〜", "楽しい！"],
        heal: ["痛いの飛んでけ〜", "回復魔法！", "治ったかな？"],
        levelup: ["レベルアップ！✨", "新しい魔法だ！", "成長したよ！"],
        lowHunger: ["お腹すいた...", "ケーキ..."],
        lowMood: ["はぁ...", "遊んで..."],
        lowHealth: ["うう... 辛い...", "助けて..."]
      },
      'cat-orange': {
        idle: ["ニャー...", "ゴロゴロ...", "（じーっ）", "（伸び〜）"],
        surprised: ["ハァ？！", "ニャッ！"],
        happy: ["ゴロゴロ~", "ニャ~"],
        love: ["ニャ~ ❤️", "（ペロペロ）"],
        sleep: ["Zzz...", "（丸まる）"],
        angry: ["シャー！", "（ガブッ）"],
        feed: ["ニャ！(モグモグ)", "ゴロゴロ... (美味)", "魚？"],
        play: ["ニャ！(ダッシュ)", "（お尻フリフリ）", "ズーム！"],
        heal: ["ニャ... (ペロペロ)", "ゴロゴロ..."],
        levelup: ["ガオー！(冗談)", "ビッグキャット！", "レベルアップニャ！"],
        lowHunger: ["ニャ？(ご飯？)", "ニャー！！！(空腹)"],
        lowMood: ["... (しっぽ)", "ニャ..."],
        lowHealth: ["シャー...", "（隠れる）"]
      }
    }
  }
};
