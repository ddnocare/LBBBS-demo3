// 中英双语：文案字典 + 语言切换
// MSG 为既有键名 API；PAIRS 以英文原文作为键，覆盖全站静态与动态固定文案。
const lang = () => (document.documentElement.lang || 'en').startsWith('zh') ? 'zh' : 'en';
export const getLang = lang;

export const MSG = {
  en: {
    menuOpen: 'Open menu', menuClose: 'Close menu',
    search: 'Search', searchPlaceholder: 'Search furniture, spaces, collections…',
    popular: 'POPULAR SEARCHES', suggested: 'Suggested for you', results: 'Results for',
    noResults: 'No matching products', readStory: 'Read the story', allStories: 'All stories',
    addCart: 'Add to cart', inquire: 'Inquire about this piece', viewDetails: 'View product details →',
    qty: 'Quantity', subtotal: 'Subtotal', checkout: 'Proceed to checkout',
    signIn: 'Sign in', create: 'Create account', signOut: 'Sign out',
    email: 'Email', password: 'Password', name: 'Name',
    dimensions: 'Dimensions', materials: 'Materials', lead: 'Lead time',
    cartEmpty: 'Your cart is empty', resultsCount: n => `${n} piece${n === 1 ? '' : 's'}`,
    cookieTitle: 'This website uses cookies',
    cookieLead: 'This website uses cookies to give you the best browsing experience. Read our Privacy Policy for details.',
    necessary: 'Necessary', preferences: 'Preferences', statistics: 'Statistics', marketing: 'Marketing',
    decline: 'Decline', allowSelection: 'Allow selection', allowAll: 'Allow all',
    showDetails: 'Show details', hideDetails: 'Hide details',
    newsletter: 'Shape your space with YIFAN',
    sent: 'Thank you — your message has been sent.',
    errName: 'Please enter at least 2 characters',
    errEmail: 'Please enter a valid email address',
    errMessage: 'Please describe at least 10 characters',
    savedOffline: 'Saved locally in this browser.',
    sendFailed: 'Could not send right now. Please email us or try again.',
    subscribed: 'Thanks! Your email has been saved.',
    loading: 'Loading…'
  },
  zh: {
    menuOpen: '打开菜单', menuClose: '关闭菜单',
    search: '搜索', searchPlaceholder: '搜索家具、空间、系列…',
    popular: '热门搜索', suggested: '为你推荐', results: '搜索结果',
    noResults: '没有匹配的产品', readStory: '阅读文章', allStories: '全部文章',
    addCart: '加入购物车', inquire: '咨询此产品', viewDetails: '查看产品详情 →',
    qty: '数量', subtotal: '小计', checkout: '前往结账',
    signIn: '登录', create: '创建账户', signOut: '退出登录',
    email: '邮箱', password: '密码', name: '姓名',
    dimensions: '尺寸', materials: '材质', lead: '交期',
    cartEmpty: '购物车是空的', resultsCount: n => `共 ${n} 款`,
    cookieTitle: '本网站使用 Cookie',
    cookieLead: '本网站使用 Cookie 以提供最佳浏览体验。详情请阅读我们的隐私政策。',
    necessary: '必要', preferences: '偏好', statistics: '统计', marketing: '营销',
    decline: '拒绝', allowSelection: '允许选择', allowAll: '全部允许',
    showDetails: '显示详情', hideDetails: '收起详情',
    newsletter: '与 YIFAN 一起塑造你的空间',
    sent: '谢谢 — 您的消息已发送。',
    errName: '姓名请至少输入 2 个字符',
    errEmail: '请输入有效的邮箱地址',
    errMessage: '需求描述请至少写 10 个字符',
    savedOffline: '已保存在此浏览器中。',
    sendFailed: '暂时无法发送，请稍后重试或通过 WhatsApp 联系我们。',
    subscribed: '谢谢！您的邮箱已保存。',
    loading: '加载中…'
  }
};

// 英文原文 → 中文：覆盖导航、首页、页脚、筛选、商品、表单、内容页等固定文案。
const PAIRS = [
  // 无障碍标签
  ['Open menu', '打开菜单'], ['Close menu', '关闭菜单'], ['Search', '搜索'],
  ['Main navigation', '主导航'], ['Close search', '关闭搜索'],
  ['Previous', '上一个'], ['Next', '下一个'], ['Scroll down', '向下滚动'], ['Back to top', '返回顶部'], ['WhatsApp / WeChat', 'WhatsApp / 微信'],
  ['Previous products', '上一组产品'], ['Next products', '下一组产品'],
  ['Expand submenu', '展开子菜单'],
  // 导航 / 分类
  ['Journal', '生活志'], ['Indoor', '室内'], ['Living', '客厅'], ['Dining', '餐厅'],
  ['Bed', '床'], ['Bedroom', '卧室'], ['Study', '书房'], ['Outdoor', '户外'],
  ['Lighting', '灯具'], ['Rugs', '地毯'], ['Decor', '软装'],
  ['View All →', '查看全部 →'], ['Coming soon', '即将上线'], ['Visit the page →', '访问页面 →'],
  ['All Sofas', '全部沙发'], ['Sofas', '沙发'], ['Armchairs', '扶手椅'], ['Coffee Tables', '茶几'],
  ['TV Units', '电视柜'], ['Bookshelves', '书架'], ['All Dining Tables', '全部餐桌'],
  ['Chairs', '椅子'], ['All Chairs', '全部椅子'], ['Sideboards', '餐边柜'],
  ['Bar Cabinets', '酒柜'], ['Bar Stools', '吧椅'], ['Benches', '长凳'],
  ['All Beds', '全部床具'], ['Nightstands', '床头柜'], ['Wardrobes', '衣柜'],
  ['Dressing Tables', '梳妆台'], ['All Desks', '全部书桌'], ['Desk Chairs', '书桌椅'],
  ['Bookcases', '书柜'], ['Leather', '皮革'], ['Fabric', '布艺'], ['Wood', '实木'],
  ['All Armchairs', '全部扶手椅'], ['All Coffee Tables', '全部茶几'], ['All TV Units', '全部电视柜'],
  ['Dining Tables', '餐桌'], ['All Sideboards', '全部餐边柜'], ['All Bar Cabinets', '全部酒柜'],
  ['All Bar Stools', '全部吧椅'], ['All Benches', '全部长凳'], ['Beds', '床具'],
  ['Chest of Drawers', '斗柜'], ['All Nightstands', '全部床头柜'], ['All Wardrobes', '全部衣柜'],
  ['All Dressing Tables', '全部梳妆台'], ['All Chest of Drawers', '全部斗柜'],
  ['Marble & Stone', '大理石与石材'], ['Round', '圆形'],
  // 搜索面板
  ['Search furniture, spaces, collections…', '搜索家具、空间、系列…'],
  ['POPULAR SEARCHES', '热门搜索'], ['Suggested for you', '为你推荐'],
  // 首页主标题眉题
  ['CURATED HOME COLLECTION', '精选家居系列'],
  ['YIFAN home', '意梵国际家居 · YIFAN 首页'],
  ['YIFAN curated home collection living room', '意梵国际家居 curated home collection living room'],
  ['From one piece of furniture,', '从一件家具，'], ['to a complete home.', '到一个完整的家。'],
  ['Furniture, woodwork, stone and soft furnishings, selected within one coherent spatial language.', '家具、木作、石材与软装搭配，在同一套空间逻辑里完成选择。'],
  // 首页 Journal 区块
  ['Journal · Product News · Oct 13, 2026', '生活志 · 新品速递 · 2026年10月13日'],
  ['Oct 13, 2026', '2026年10月13日'], ['Sep 28, 2026', '2026年9月28日'], ['Sep 06, 2026', '2026年9月6日'],
  ['Rust, Check, and Cream', '铁锈色、格纹与奶油白'],
  ['Three arrivals that share a quiet confidence: the Damier checkerboard cabinet in oak and ebonized oak, the Arena armchair in cream bouclé, and the Hermes chair in rust botanical jacquard.', '本季三件新品共享一种安静的自信：橡木与炭化橡木的 Damier 棋盘格柜、奶油色圈绒 Arena 扶手椅，以及铁锈色植物提花 Hermes 单椅。'],
  ['Read the story →', '阅读文章 →'], ['All stories →', '全部文章 →'],
  ['All stories', '全部文章'], ['← All stories', '← 全部文章'],
  // 可持续发展
  ['Sustainability', '可持续发展'], ['Materials,', '材料，'], ['Responsibly', '取之有道'],
  ['A YIFAN piece begins with what it is made of. Selected timber, natural stone, woven textiles and leather that ages gracefully. We choose materials that improve with living, because the most sustainable object is the one you never replace.', '一件 YIFAN 家具，始于它的材质。精选木材、天然石材、织物与优雅老去的皮革。我们选择随生活愈发美好的材料，因为最可持续的物品，是你永远不必更换的那一件。'],
  ['How we work →', '我们的做法 →'],
  ['Selected Timber', '精选木材'], ['Oak, walnut and veneer', '橡木、胡桃木与木皮'],
  ['Natural Stone', '天然石材'], ['Considered finishes', '细致饰面'],
  ['Natural Textiles', '天然织物'], ['Linen and woven fabrics', '亚麻与织物'],
  ['Leather', '皮革'], ['Ages beautifully', '历久弥新'],
  // 创始人信
  ['A room should be composed, not filled.', '房间应当被经营，而非被填满。'],
  ['When we began YIFAN, we were not trying to build a furniture company. I was chasing a feeling, the stillness of a room in which every object has earned its place.', '创立 YIFAN 之初，我们并非想开一家家具公司。我追寻的是一种感觉——一个每件物品都各得其所的安静房间。'],
  ['We live in an age of more, more choice, more noise, more things. A home should be the one place that asks for less: fewer objects, better chosen, quietly certain of themselves.', '我们生活在一个“更多”的时代：更多选择、更多喧嚣、更多物品。家，应该是那个反过来要求“更少”的地方：物件更少，选择更好，安静而笃定。'],
  ['It is not what you look at that matters. It is what you see. Two people walk into the same room, one notices objects, the other feels proportion. We design for the second.', '重要的不是你看着什么，而是你看见了什么。两个人走进同一个房间，一个注意物件，另一个感受比例。我们为后者设计。'],
  ['Taste is the discipline of leaving things out.', '品味，是懂得省略。'],
  ['A chair must earn its corner. A table must deserve its light. When an object is right, you feel it before you see it, and you go on feeling it for decades. That is why we are not interested in seasons. Trends arrive loudly and leave quietly. Proportion, material and light never go out of style.', '一把椅子要配得上它的角落，一张桌子要值得它的光。一件物品对了，你先感觉到，再看见，并在几十年里持续感受到。所以我们对潮流没有兴趣。潮流喧闹而来，悄然而去。比例、材质与光，永不过时。'],
  ['We choose materials that age with dignity, leather that gathers patina, linen that softens, brass that mellows. An object should improve with living, the way a favorite book improves with rereading.', '我们选择有尊严地老去的材料：会形成包浆的皮革、越发柔软的亚麻、渐趋温润的黄铜。一件物品应随生活变得更好，就像一本挚爱的书，重读时更有意味。'],
  ['Good design is invisible effort. Nothing rattles, nothing squeaks, nothing begs for attention, and precisely because of that, you never think about it. You simply live.', '好的设计是不留痕迹的用心。没有晃动，没有异响，没有一件物品乞求关注。正因如此，你从不会想起它。你只是生活。'],
  ["People sometimes mistake slowness for cost. It isn't. Time is the material. Walnut rests before it becomes a table. Good leather is ordinary on day one and beautiful years later. The opposite of fast is not slow. The opposite of fast is lasting.", '人们有时把缓慢误认为成本。并非如此。时间本身就是材料。胡桃木要静置后才成为桌子。好皮革在第一天生平无奇，多年后却美不胜收。快的反面不是慢，是持久。'],
  ['Luxury, to us, has never been about rarity or price. It is the luxury of space, of light, of time, a room you do not want to hurry through, a chair you reach for without thinking.', '奢华对我们而言，从来与稀缺或价格无关。它是空间的奢侈、光的奢侈、时间的奢侈——一个你不愿匆匆穿过的房间，一把你不假思索便坐下的椅子。'],
  ['We measure our work in decades. If a piece still feels inevitable in twenty years, right in its proportions, right in its weight, then it was designed well. Not before.', '我们以数十年衡量作品。如果一件家具二十年后依然显得理所当然——比例对了，分量对了——那它才算设计得好。在那之前都不算。'],
  ['A home is where life actually happens, the celebrations and the Tuesday breakfasts. Furniture cannot create those moments. It can only be worthy of them.', '家是生活真正发生的地方，是庆典，也是周二的早餐。家具无法创造那些时刻，它只能配得上它们。'],
  ['A good room is never finished. It is edited, slowly, over years. We hope our pieces give you something worth editing around, quiet constants in a changing life.', '好的房间永远不会完工。它被一年一年地慢慢修订。愿我们的家具，给你一些值得围绕它修订的东西——变化生活中安静的不变。'],
  ['None of this is nostalgia. We are not trying to recreate the past. We are trying to protect the future from the disposable.', '这一切并非怀旧。我们不想重现过去，只想保护未来不被一次性消耗。'],
  ['Thank you for giving something quiet a place in your home. In a loud world, choosing quiet is a small act of resistance.', '谢谢你，让一份安静在你的家里有了一席之地。在一个喧闹的世界里，选择安静，是一种微小的抵抗。'],
  ['With gratitude,', '谨致谢意，'],
  ['Design Studio', '设计工作室'], ['Our story', '品牌故事'],
  ['Back', '返回'], ['Cart', '购物车'],
  // 页脚
  ['Explore', '探索'], ['Customer Experience', '客户服务'], ['Legal', '法律条款'],
  ['Follow', '关注'], ['Company', '公司'], ['Contact', '联系我们'],
  ['Placing an order', '订购流程'], ['Shipping & Returns', '配送与退换'],
  ['Assembly & Care', '安装与保养'], ['Quality & Care', '品质与养护'],
  ['Project Enquiry', '项目咨询'], ['Payment', '付款方式'], ['FAQs', '常见问题'],
  ['Privacy Policy', '隐私政策'], ['Terms & Conditions', '条款与条件'],
  ['Cookie settings', 'Cookie 设置'], ['Letters from the director →', '致顾客的一封信 →'],
  ['Leadership team →', '设计团队 →'],
  ['Join the YIFAN community for early access to new collections and curated inspiration, delivered to your inbox.', '加入 YIFAN 社区，抢先了解新品系列与精选灵感。'],
  ['E-mail address', '电子邮箱'], ['Subscribe', '订阅'],
  ['Shape your space with YIFAN', '与 YIFAN 一起塑造你的空间'],
  ['All rights reserved.', '保留所有权利。'],
  ['© 2026 意梵国际家居 · YIFAN. All rights reserved.', '© 2026 意梵国际家居 · YIFAN. 保留所有权利。'],
  // 灯箱 / 账户弹窗
  ['View Product', '查看产品'], ['Product images', '产品图片'],
  ['Product gallery', '产品图集'], ['View image', '查看图片'],
  ['Close', '关闭'], ['Previous image', '上一张'], ['Next image', '下一张'],
  ['Account', '账户'], ['Sign in to review your quotations and saved selections.', '登录以查看您的报价与收藏。'],
  ['Continue', '继续'],
  // 列表 / 筛选
  ['Collections', '产品系列'], ['Material', '材质'], ['Space', '空间'], ['Type', '类型'],
  ['Finish', '饰面'], ['Width', '宽度'], ['Shape', '形状'], ['Color', '颜色'],
  ['Seats', '座位数'], ['Seat height', '座高'], ['All spaces', '全部空间'],
  ['All types', '全部类型'], ['All', '全部'], ['Sort', '排序'], ['Featured', '精选'],
  ['Name A–Z', '名称 A–Z'], ['Name Z–A', '名称 Z–A'], ['Price ↑', '价格 ↑'], ['Price ↓', '价格 ↓'],
  ['Search products…', '搜索产品…'], ['Search products', '搜索产品'],
  ['Made to order, made to last. Browse {n} pieces across four spaces.', '按单定制，经久耐用。浏览四大空间共 {n} 件产品。'],
  ['Sofa', '沙发'], ['Armchair', '扶手椅'], ['Coffee table', '茶几'], ['TV unit', '电视柜'],
  ['Dining table', '餐桌'], ['Dining chair', '餐椅'], ['Sideboard', '餐边柜'],
  ['Bar cabinet', '酒柜'], ['Bar stool', '吧椅'], ['Nightstand', '床头柜'],
  ['Wardrobe', '衣柜'], ['Tall cabinet', '衣柜'], ['Tables', '桌几'], ['Dressing table', '梳妆台'], ['Desk', '书桌'],
  ['Desk chair', '书桌椅'], ['Bookcase', '书柜'], ['Dining bench', '长凳'],
  ['Bedroom chair', '椅子'], ['Chest of drawers', '斗柜'], ['Solid wood', '实木'],
  ['Browse the collection', '浏览系列'],
  ['No pieces match those filters.', '没有符合筛选条件的产品。'], ['Clear all', '清除全部'],
  // 产品详情
  ['Home', '首页'], ['days, made to order', '天，按单定制'],
  ['Every piece is made to order in Foshan. Contact us for finish and size customization.', '每件产品均在佛山按单定制。如需调整饰面与尺寸，请联系我们。'],
  ['You may also like', '你可能也喜欢'], ['added to cart', '已加入购物车'],
  ['Decrease', '减少'], ['Increase', '增加'], ['Remove', '移除'],
  ['Page not found', '页面未找到'], ['The page you are looking for does not exist.', '您访问的页面不存在。'],
  ['Back to home', '返回首页'],
  // 购物车 / 结账 / 账户
  ['Your selection', '你的选择'], ['Shopping cart', '购物车'],
  ['Prices are placeholders. Final quotation follows customization and shipping.', '所标价格为参考价，最终报价以定制与配送方案为准。'],
  ['Continue shopping', '继续选购'], ['Checkout', '结账'], ['Almost there', '即将完成'],
  ['Request a quotation', '获取报价'],
  ['This is an inquiry, not a payment. Our team will contact you with a tailored quote.', '这是询价而非付款。我们的团队将与您联系并提供专属报价。'],
  ['Contact', '联系方式'], ['Full name', '姓名'], ['Phone / WhatsApp', '电话 / WhatsApp'],
  ['Project', '项目'], ['City / Country', '城市 / 国家'], ['Timeline', '时间'],
  ['Flexible', '灵活'], ['Within 3 months', '三个月内'], ['ASAP', '尽快'],
  ['Notes', '备注'], ['pieces · Indicative total', '件 · 参考总价'],
  ['No payment is taken. Final quote includes customization and shipping.', '本站不收款。最终报价包含定制与配送费用。'],
  ['Send inquiry', '发送询价'], ['Name', '姓名'], ['Email', '邮箱'],
  ['Hello, I\'m interested in "{p}". Could you tell me more about customization and pricing?', '您好，我对“{p}”很感兴趣。能否介绍一下定制与价格？'],
  ['Thank you', '谢谢'], ['Inquiry received', '已收到询价'],
  ['Your reference is', '您的编号是'],
  ['We will be in touch shortly with a tailored quotation.', '我们将尽快与您联系，提供专属报价。'],
  ['View my inquiries', '查看我的询价'], ['Your account', '你的账户'],
  ['8–20 characters · 1 uppercase · 1 special character', '8–20 位 · 含 1 个大写字母 · 1 个特殊字符'],
  ['Your account and quotation history are stored in this browser.', '您的账户与报价记录仅保存在此浏览器中。'],
  ['Password must be 8–20 characters with 1 uppercase and 1 special character.', '密码须为 8–20 位，含 1 个大写字母和 1 个特殊字符。'],
  ['No local account found. Please create one.', '未找到本地账户，请先创建。'],
  ['Email or password does not match.', '邮箱或密码不匹配。'],
  ['Account created', '账户已创建'], ['Signed in as', '已登录：'], ['Signed out', '已退出'],
  ['My inquiries & orders', '我的询价与订单'], ['No inquiries yet.', '暂无询价。'], ['Hello,', '你好，'],
  ['Start browsing', '开始浏览'], ['pieces', '件'], ['Removed from cart', '已从购物车移除'],
  // 询价弹窗 / 表单
  ['Inquire', '询价'], ["Let's talk about your space", '聊聊你的空间'],
  ['We reply within one working day with a tailored quotation.', '我们在一个工作日内回复专属报价。'],
  ['Contact page', '联系页面'], ['Sending…', '发送中…'], ['Message', '需求描述'],
  ['Sending…', '发送中…'],
  ['This website uses cookies to give you the best browsing experience.', '本网站使用 Cookie 以提供最佳浏览体验。'],
  // Cookie 详情
  ['core navigation, cart and security.', '核心导航、购物车与安全功能。'],
  ['remembers your language and display choices.', '记住您的语言与显示偏好。'],
  ['anonymous usage measurement.', '匿名使用情况统计。'],
  ['relevant communications and remarketing.', '相关资讯与再营销。'],
  // 内容页：Journal / Article
  ['Notes from the workshop', '来自工坊的笔记'],
  ['Product news, material studies, and letters from the studio.', '新品动态、材质研究与来自设计工作室的手记。'],
  ['Not found', '未找到'],
  ['The autumn floor is a study in restraint. Three new pieces arrive together, each with a distinct voice, yet all sharing the same quiet confidence that defines a YIFAN room.', '秋日展厅是一场关于节制的探索。三件新品同时登场，各有声音，却共享定义 YIFAN 空间的那种安静自信。'],
  ['The Damier cabinet pairs oak with ebonized oak in a checkerboard marquetry grid, its zigzag door reveal rewarding a second look. In the dining room, the Mackintosh table carries the same idea into end-grain oak.', 'Damier 柜以橡木与炭化橡木拼出棋盘格，Z 形开门细节越看越有意味。餐厅里的 Mackintosh 餐桌，把同样的想法带进了端面橡木。'],
  ['The Arena armchair brings a soft counterpoint: a cream bouclé shell with twin arched cutouts, quiet in color and generous in shape.', 'Arena 扶手椅带来柔和的对照：奶油色圈绒包覆，双拱形镂空靠背，色彩安静，形体舒展。'],
  ['The Hermes chair adds warmth in rust botanical jacquard. Fully upholstered, it holds a corner without asking for attention.', 'Hermes 单椅以铁锈色植物提花添入暖意。全包覆设计，占据一角却不张扬。'],
  ['The Long View', '长远的眼光'],
  ['On designing for the tenth year rather than the first season.', '为第十年而设计，而非第一季。'],
  ['There is a particular kind of furniture that never announces itself. You stop noticing it because it has become part of the rhythm of the room.', '有一类家具从不张扬。你不再注意它，因为它已成为房间节奏的一部分。'],
  ['That invisibility is not an absence of design. It is design that has done its work so thoroughly that only the living remains visible.', '这种“隐形”并非没有设计，而是设计做得如此彻底，以至于只剩下生活本身可见。'],
  ['We think about the tenth year when we draw a chair. Will the joint still be tight? Will the leather have grown into its shape?', '画一把椅子时，我们想的是第十年。榫卯是否依然紧实？皮革是否已长成它的形状？'],
  ['The pieces that survive are not the loudest. They are the ones that were never trying to be the center of attention.', '留存下来的家具不是最喧闹的，而是那些从未想要成为焦点的。'],
  ['Material Notes: Oak', '材质笔记：橡木'],
  ['A closer look at the timber at the heart of the collection.', '走近系列核心的木材。'],
  ['Oak is the most honest material in the workshop. It takes a finish beautifully, but it also remembers everything.', '橡木是工坊里最诚实的材料。它能完美上漆，也记住一切。'],
  ['We choose our timber carefully and let it rest before it becomes a table. Rushing this step makes a piece tired by year five.', '我们精心挑选木材，并让它静置后才做成桌子。省略这一步，家具到第五年就会显出疲态。'],
  ['Left open, oak moves with the seasons. It is not a flaw to be engineered away but a quality to be designed around.', '未经封闭的橡木会随季节呼吸。这不是要被消除的缺陷，而是要被顺着设计的特质。'],
  ['The goal is not to freeze the material in time. It is to give it a form graceful enough to change inside.', '目标不是把材料冻结在时间之外，而是给它一个足以优雅变化的形式。'],
  // 内容页：About
  ['意梵国际家居 · YIFAN is a high-end minimalist and luxe custom furniture studio in Foshan. We design and make to order, controlling every step from raw material to delivery.', '意梵国际家居 · YIFAN 是位于佛山的高端极简与轻奢定制家具工作室。我们自主设计、按单制作，把控从原料到交付的每一步。'],
  ['We believe a home should ask for less: fewer objects, better chosen, quietly certain of themselves. Our work is measured in decades, not seasons.', '我们相信家应该要求更少：物件更少，选择更好，安静而笃定。我们的作品以数十年衡量，而非季节。'],
  ['Based in', '位于'], ['Foshan', '佛山'], ['Product types', '产品品类'], ['Pieces in catalogue', '在售产品'],
  ['Made to order', '按单定制'], ['Production', '生产方式'], ['Start a conversation', '开始对话'],
  // Coming soon
  ['{title} pieces are being composed in our Foshan workshop and will arrive soon. Meanwhile, explore the full catalogue or write to us about what you are looking for.', '{title} 系列正在佛山工坊精心打磨，即将上线。与此同时，欢迎浏览完整目录，或告诉我们您在寻找什么。'],
  ['Explore collections', '探索系列'], ['Contact us', '联系我们'],
  // 信息页：Contact
  ['Get in touch', '联系我们'], ['Tell us about your space. We reply within one working day.', '说说您的空间。我们会在一个工作日内回复。'],
  ['Studio', '工作室'], ['Direct', '直联'],
  ['Send an inquiry', '发送询价'], ['Send an inquiry →', '发送询价 →'], ['Send message', '发送消息'],
  // 信息页：Placing an order
  ['How it works', '订购流程'],
  ['From first sketch to final delivery, every order follows the same careful path.', '从第一张草图到最终交付，每笔订单都遵循同样严谨的流程。'],
  ['01 · Enquire', '01 · 咨询'], ['Send us your space, dimensions, and inspiration. We respond within one working day.', '提供您的空间、尺寸与灵感，我们会在一个工作日内回复。'],
  ['02 · Design & quote', '02 · 设计与报价'], ['We propose pieces, materials, and finishes with a detailed quotation.', '我们提供家具、材质与饰面建议，并附详细报价。'],
  ['03 · Production', '03 · 生产'], ['Made to order, with careful quality control at every stage.', '按单制作，每一步都经过细致的质量把控。'],
  ['04 · Delivery', '04 · 交付'], ['Careful packing and installation guidance; delivery confirmed in your quotation.', '仔细包装并提供安装指导；配送方式随报价确认。'],
  // 信息页：Shipping & Returns
  ['Customer experience', '客户服务'],
  ['Clear terms for delivery and the rare occasion something needs to come back.', '清晰的配送条款，以及少数需要退换情况下的处理方式。'],
  ['Delivery', '配送'],
  ['Lead time varies by piece and customization. Delivery scope, timing and cost are confirmed in your quotation.', '交期因产品与定制方案而异。配送范围、时间与费用在报价中确认。'],
  ['Returns', '退换'],
  ['Because each piece is made to order, standard items are not returnable. If anything arrives damaged, contact us with photos and we will help.', '由于每件产品均为定制，标准商品不支持退货。若收货时有损坏，请附照片联系我们，我们会协助处理。'],
  // 信息页：Assembly & Care
  ['Simple care keeps a YIFAN piece improving with living.', '简单保养，让 YIFAN 家具随生活愈发美好。'],
  ['Assembly', '安装'], ['Most pieces arrive fully assembled. Larger items require minimal assembly with the included hardware.', '大多数产品交付时已组装完成。较大件只需使用随附五金进行简单安装。'],
  ['Care', '保养'], ['Dust with a soft, dry cloth. Avoid direct sunlight and standing water. Condition leather periodically.', '用柔软干布除尘。避免阳光直射与积水。定期为皮革做养护。'],
  // 信息页：Guarantee / Financing / Payment
  ['Quality & Care', '品质与养护'], ['How we build and care for a YIFAN piece.', '我们如何制作与养护 YIFAN 家具。'],
  ['Every piece is made to order with attention to joinery, finish and material. We are glad to advise on care and repair for normal use — contact us about your piece and we will help.', '每件产品均按单制作，注重榫卯、饰面与材质。我们很乐意就日常使用中的养护与修复提供建议——欢迎联系并告知您的产品。'],
  ['Project Enquiry', '项目咨询'], ['Tell us about a whole-home project.', '告诉我们您的整装项目。'],
  ['For whole-home projects, contact us with your scope, timeline and priorities. We will respond with a tailored proposal.', '整装项目请告知范围、时间与重点，我们将提供专属方案。'],
  ['Payment terms for made-to-order work.', '定制产品的付款条款。'],
  ['Payment terms are confirmed in your quotation and agreed before production begins. No payment is taken on this website.', '付款条款在报价中确认，并在生产前达成一致。本网站不收款。'],
  // 信息页：FAQ
  ['Frequently asked questions', '常见问题'], ['Short answers to the questions we hear most.', '常见问题简答。'],
  ['Do you manufacture everything yourselves?', '所有产品都由你们自己制造吗？'],
  ['We design every piece and produce to order in Foshan. Ask us about any piece and we will share its materials and construction.', '每件产品均由我们设计并在佛山按单制作。欢迎咨询任意一款，我们会说明其材质与结构。'],
  ['What is the lead time?', '交期是多久？'],
  ['Lead time varies by piece and customization. We confirm it in your quotation, along with delivery.', '交期因产品与定制方案而异，我们在报价中一并确认配送安排。'],
  ['Can I customize dimensions, materials, and finishes?', '可以定制尺寸、材质与饰面吗？'],
  ['Yes. Every piece can be tailored. Send us your requirements.', '可以。每件产品均可定制，请告知您的需求。'],
  ['Do you take on projects outside China?', '你们承接中国以外的项目吗？'],
  ['Yes. We can discuss projects outside China; delivery scope and timing are confirmed in your quotation.', '可以。我们可以讨论中国以外的项目；配送范围与时间随报价确认。'],
  // 信息页：Privacy / Terms
  ['Legal', '法律条款'], ['How this site handles your data.', '本网站如何处理您的数据。'],
  ['Cart contents, account details, inquiries and newsletter sign-ups are stored in your browser only. Nothing is sent to a server; please use WhatsApp for a direct quotation request. No advertising or tracking scripts are loaded.', '购物车、账户信息、询价与订阅仅保存在您的浏览器中。数据不会发送到服务器；如需直接询价，请使用 WhatsApp。本站不加载任何广告或追踪脚本。'],
  ["Your cookie consent choice is stored locally. You can change it at any time by clearing this site's browser data.", '您的 Cookie 选择保存在本地。您可随时清除本站浏览器数据来重设。'],
  ['Terms for made-to-order furniture.', '定制家具条款。'],
  ['Prices shown are indicative. Every order is confirmed by a written quotation covering customization and shipping. No payment is taken on this website.', '所标价格为参考价。每笔订单均以书面报价确认，涵盖定制与配送。本网站不收款。']
];

const EN2ZH = new Map(PAIRS);
const ZH2EN = new Map(PAIRS.map(([en, zh]) => [zh, en]));
const ORIGINAL = new WeakMap();
const NODES = 'a, button, span, h1, h2, h3, h4, p, summary, label, dt, dd, strong, em, legend, option, li';

// 以英文原文查词；若当前已是中文，用反查表还原英文源文后缓存，保证双向切换。
function translateNodes(root) {
  const all = root.matches?.(NODES) ? [root, ...root.querySelectorAll(NODES)] : root.querySelectorAll(NODES);
  all.forEach(n => {
    if (n.hasAttribute('data-i18n')) {
      const v = t(n.dataset.i18n);
      if (typeof v === 'string') n.textContent = v;
      return;
    }
    if (n.children.length || n.hasAttribute('data-i18n-skip') ||
        n.hasAttribute('data-cart-count') || n.getAttribute('aria-live') === 'polite') return;
    let en = ORIGINAL.get(n);
    if (en == null) {
      const cur = n.textContent;
      en = ZH2EN.get(cur.trim()) || cur;
      ORIGINAL.set(n, en);
    }
    n.textContent = lang() === 'zh' ? (EN2ZH.get(en.trim()) || en) : en;
  });
}

const translateAuto = root => translateNodes(root);

// 供动态页面/弹窗在渲染后调用：渲染模板保持英文源文即可完成中文化。
export const retranslate = root => { if (root) translateNodes(root); };

export const t = key => {
  const d = MSG[lang()] || MSG.en;
  if (key in d) return d[key];
  return lang() === 'zh' ? (EN2ZH.get(key) ?? key) : key;
};

// 带占位符的文案：fmt('Made to order… {n}…', { n: 1754 })
export const fmt = (key, vars = {}) => {
  let s = String(t(key));
  Object.entries(vars).forEach(([k, v]) => { s = s.split('{' + k + '}').join(String(v)); });
  return s;
};

export function setLang(next) {
  document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('.lang-toggle').forEach(n => n.textContent = next === 'zh' ? 'ZH' : 'EN');
  document.querySelectorAll('[data-i18n]').forEach(n => {
    const v = t(n.dataset.i18n);
    if (typeof v === 'string') n.textContent = v;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(n => n.setAttribute('placeholder', t(n.dataset.i18nPlaceholder)));
  document.querySelectorAll('[data-i18n-aria]').forEach(n => n.setAttribute('aria-label', t(n.dataset.i18nAria)));
  document.querySelectorAll('[data-i18n-auto]').forEach(translateAuto);
  window.dispatchEvent(new CustomEvent('i18n:change', { detail: { lang: next } }));
}
