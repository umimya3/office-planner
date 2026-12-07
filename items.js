'use strict';
/* ═══ items.js — 家具・構造・備品・OA用品の定義データ（ロジックなし）═══
   index.html の本体スクリプトより前に読み込むこと */

// ── 家具 ──
const FURN_DEFS = [
  // デスク
  {cat:'デスク',name:'デスク W140',w:1.4,h:0.7,color:'#4a90d9',icon:'🖥'},
  {cat:'デスク',name:'デスク W160',w:1.6,h:0.7,color:'#4a90d9',icon:'🖥'},
  {cat:'デスク',name:'デスク W120',w:1.2,h:0.6,color:'#4a90d9',icon:'🖥'},
  {cat:'デスク',name:'L字デスク',w:1.8,h:1.2,color:'#3a7bc8',icon:'🖥'},
  {cat:'デスク',name:'スタンディング',w:1.2,h:0.6,color:'#5aa0e9',icon:'🖥'},
  {cat:'デスク',name:'フリーアドレス',w:2.4,h:0.7,color:'#4a90d9',icon:'🖥'},
  {cat:'デスク',name:'作業台',w:1.8,h:0.75,color:'#5588bb',icon:'🔧'},
  // チェア
  {cat:'チェア',name:'オフィスチェア',w:0.6,h:0.6,color:'#7cb87a',icon:'🪑',round:true},
  {cat:'チェア',name:'ハイバックチェア',w:0.65,h:0.65,color:'#5da85b',icon:'🪑',round:true},
  {cat:'チェア',name:'スツール',w:0.45,h:0.45,color:'#9ccc9a',icon:'🪑',round:true},
  {cat:'チェア',name:'ソファ 2P',w:1.5,h:0.75,color:'#4a9848',icon:'🛋'},
  {cat:'チェア',name:'ソファ 3P',w:2.1,h:0.8,color:'#4a9848',icon:'🛋'},
  {cat:'チェア',name:'ラウンジチェア',w:0.8,h:0.8,color:'#6ab068',icon:'🛋'},
  // 会議用
  {cat:'会議用',name:'会議テーブル S',w:1.8,h:0.9,color:'#e67e5a',icon:'📋'},
  {cat:'会議用',name:'会議テーブル M',w:2.4,h:1.0,color:'#e67e5a',icon:'📋'},
  {cat:'会議用',name:'会議テーブル L',w:3.6,h:1.2,color:'#d06a45',icon:'📋'},
  {cat:'会議用',name:'丸テーブル S',w:0.8,h:0.8,color:'#f08060',icon:'📋',round:true},
  {cat:'会議用',name:'丸テーブル M',w:1.2,h:1.2,color:'#f08060',icon:'📋',round:true},
  {cat:'会議用',name:'ホワイトボード',w:1.8,h:0.08,color:'#f0c060',icon:'📝'},
  {cat:'会議用',name:'プロジェクター台',w:0.5,h:0.4,color:'#b86030',icon:'📽'},
  {cat:'会議用',name:'モニター台',w:1.2,h:0.1,color:'#c07050',icon:'🖥'},
  // 収納
  {cat:'収納',name:'本棚 W90',w:0.9,h:0.4,color:'#b07fd4',icon:'📚'},
  {cat:'収納',name:'本棚 W180',w:1.8,h:0.4,color:'#b07fd4',icon:'📚'},
  {cat:'収納',name:'本棚 W120',w:1.2,h:0.4,color:'#b07fd4',icon:'📚'},
  {cat:'収納',name:'キャビネット',w:0.9,h:0.45,color:'#9060b8',icon:'🗄'},
  {cat:'収納',name:'ロッカー 3連',w:0.9,h:0.55,color:'#c090e8',icon:'🚪'},
  {cat:'収納',name:'ロッカー 6連',w:1.8,h:0.55,color:'#c090e8',icon:'🚪'},
  {cat:'収納',name:'袖机',w:0.4,h:0.55,color:'#a070c4',icon:'🗄'},
  {cat:'収納',name:'ワゴン',w:0.4,h:0.5,color:'#8858b0',icon:'🗄'},
  {cat:'収納',name:'シューズBOX',w:0.6,h:0.35,color:'#7048a0',icon:'📦'},
  {cat:'収納',name:'個人ロッカー(小)',w:0.35,h:0.35,color:'#e5decb',icon:'🗄'},
  {cat:'収納',name:'個人ロッカー(小-2連)',w:0.35,h:0.35,color:'#e5decb',icon:'🗄'},
  
  // OA機器
  {cat:'OA',name:'コピー機',w:0.65,h:0.7,color:'#e8c55a',icon:'🖨'},
  {cat:'OA',name:'シュレッダー',w:0.35,h:0.4,color:'#d4a840',icon:'📄'},
  {cat:'OA',name:'サーバーラック',w:0.6,h:1.0,color:'#b89020',icon:'💻'},
  {cat:'OA',name:'ルーター/SW',w:0.3,h:0.2,color:'#c8a030',icon:'🌐'},
  {cat:'OA',name:'モニター',w:0.5,h:0.1,color:'#d4b040',icon:'🖥'},
  {cat:'OA',name:'電話機',w:0.2,h:0.2,color:'#e0c060',icon:'📞'},
  // 家電・日用品
  {cat:'家電・日用品',name:'ゴミ箱',w:0.3,h:0.3,color:'#888',icon:'🗑',round:true},
  {cat:'家電・日用品',name:'ゴミ箱 45L(蓋つき)',w:0.32,h:0.42,color:'#7c858e',icon:'🗑'},
  {cat:'家電・日用品',name:'ゴミ箱 90L(蓋なし)',w:0.42,h:0.55,color:'#606972',icon:'🗑'},
  {cat:'家電・日用品',name:'電気ポット',w:0.22,h:0.28,color:'#e6dfd0',icon:'🫖'},

  {cat:'家電・日用品',name:'コーヒーメーカー',w:0.3,h:0.3,color:'#6ec6ca',icon:'☕'},
  {cat:'家電・日用品',name:'冷蔵庫',w:0.6,h:0.65,color:'#50aab5',icon:'🧊'},
  {cat:'家電・日用品',name:'電子レンジ',w:0.5,h:0.4,color:'#5abac5',icon:'🍱'},

  {cat:'家電・日用品',name:'傘立て',w:0.25,h:0.25,color:'#70a0b0',icon:'☂',round:true},
  {cat:'家電・日用品',name:'時計',w:0.3,h:0.3,color:'#a0a0c0',icon:'🕐',round:true},
  {cat:'家電・日用品',name:'消火器',w:0.2,h:0.2,color:'#e05050',icon:'🧯',round:true},

  {cat:'家電・日用品',name:'観葉植物 大',w:0.5,h:0.5,color:'#4caf7d',icon:'🌿',round:true},
  {cat:'家電・日用品',name:'観葉植物 小',w:0.3,h:0.3,color:'#4caf7d',icon:'🌿',round:true},

  // その他
  {cat:'その他',name:'人物スポーン',w:0.5,h:0.5,color:'#ff9800',icon:'👤',round:true,isSpawn:true},

];

// ── 構造 ──
const STRUCT_DEFS = [
  // 壁・ついたて
  {cat:'壁・仕切り',name:'壁(横)',w:2.0,h:0.12,color:'#8899bb',icon:'🧱'},
  {cat:'壁・仕切り',name:'壁(縦)',w:0.12,h:2.0,color:'#8899bb',icon:'🧱'},
  {cat:'壁・仕切り',name:'パーティション L',w:1.8,h:0.05,color:'#99aacc',icon:'🪟'},
  {cat:'壁・仕切り',name:'パーティション M',w:1.2,h:0.05,color:'#99aacc',icon:'🪟'},
  {cat:'壁・仕切り',name:'パーティション S',w:0.9,h:0.05,color:'#99aacc',icon:'🪟'},
  {cat:'壁・仕切り',name:'ガラスパネル',w:1.5,h:0.05,color:'#88ccee',icon:'🪟'},
  // 窓・ドア
  {cat:'窓・ドア',name:'窓 W180',w:1.8,h:0.15,color:'#88d4f0',icon:'🪟',isWindow:true},
  {cat:'窓・ドア',name:'窓 W120',w:1.2,h:0.15,color:'#88d4f0',icon:'🪟',isWindow:true},
  {cat:'窓・ドア',name:'窓 W90',w:0.9,h:0.15,color:'#88d4f0',icon:'🪟',isWindow:true},
  {cat:'窓・ドア',name:'ドア(引き戸)',w:0.9,h:0.1,color:'#c4a870',icon:'🚪',isDoor:true},
  {cat:'窓・ドア',name:'ドア(開き戸)',w:0.9,h:0.9,color:'#c4a870',icon:'🚪',isDoor:true,doorArc:true},
  {cat:'窓・ドア',name:'ドア(開き戸・逆)',w:0.9,h:0.9,color:'#c4a870',icon:'🚪',isDoor:true,doorArc:true,doorFlip:true},
  {cat:'窓・ドア',name:'両開きドア',w:1.8,h:0.1,color:'#c4a870',icon:'🚪',isDoor:true},
  {cat:'窓・ドア',name:'引き込み戸',w:0.9,h:0.08,color:'#d4b880',icon:'🚪',isDoor:true},
  // 設備
  {cat:'設備',name:'エレベーター',w:1.6,h:1.6,color:'#8090a8',icon:'🛗'},
  {cat:'設備',name:'階段',w:1.2,h:2.4,color:'#9095a0',icon:'🪜',isStair:true},
  {cat:'設備',name:'トイレ(個室)',w:0.9,h:1.4,color:'#80a8c0',icon:'🚽'},
  {cat:'設備',name:'洗面台',w:0.6,h:0.5,color:'#90b8cc',icon:'🚿'},
  {cat:'設備',name:'給湯室 S',w:1.2,h:0.6,color:'#80a898',icon:'🍳'},
  {cat:'設備',name:'受付カウンター',w:2.0,h:0.6,color:'#a09060',icon:'🏢'},
  {cat:'設備',name:'コンセント',w:0.15,h:0.15,color:'#e0e060',icon:'🔌'},
  {cat:'設備',name:'照明(角)',w:0.6,h:0.6,color:'#fff8d0',icon:'💡'},
  {cat:'設備',name:'照明(丸)',w:0.5,h:0.5,color:'#fff8d0',icon:'💡',round:true},
  {cat:'設備',name:'エアコン室内機',w:0.9,h:0.25,color:'#c0d8e8',icon:'❄'},
  {cat:'設備',name:'スプリンクラー',w:0.2,h:0.2,color:'#e08888',icon:'💧',round:true},
];

// ── 備品（現場道具）。FURN_DEFS への追加は index.html 側で従来どおり行う ──
const GENBA_DEFS = [
  // 運搬
  {cat:'現場-運搬',name:'台車(平台)',   w:1.2, h:0.6,  color:'#8B6F47', icon:'🛒'},
  {cat:'現場-運搬',name:'台車(縦長)',   w:0.6, h:1.2,  color:'#8B6F47', icon:'🛒'},
  {cat:'現場-運搬',name:'ハンドリフト', w:0.7, h:1.4,  color:'#A0522D', icon:'🔧'},
  {cat:'現場-運搬',name:'パレット L',   w:1.2, h:1.0,  color:'#C4A265', icon:'📦'},
  {cat:'現場-運搬',name:'パレット M',   w:0.8, h:0.8,  color:'#C4A265', icon:'📦'},
  {cat:'現場-運搬',name:'かご台車',     w:0.8, h:1.2,  color:'#7A8A9A', icon:'🛒'},
  // 脚立・はしご
  {cat:'現場-脚立',name:'脚立(大) 2m',  w:0.6, h:0.4,  color:'#D4A030', icon:'🪜'},
  {cat:'現場-脚立',name:'脚立(中) 1.5m',w:0.5, h:0.35, color:'#D4A030', icon:'🪜'},
  {cat:'現場-脚立',name:'脚立(小) 1m',  w:0.4, h:0.3,  color:'#D4A030', icon:'🪜'},
  {cat:'現場-脚立',name:'延長はしご',   w:0.5, h:2.0,  color:'#B89020', icon:'🪜'},
  {cat:'現場-脚立',name:'足場台',       w:1.5, h:0.6,  color:'#C8A040', icon:'🪜'},
  // 電気・動力
  {cat:'現場-電気',name:'ドラムリール(大)',w:0.5,h:0.5, color:'#CC3300', icon:'🔌', round:true},
  {cat:'現場-電気',name:'ドラムリール(小)',w:0.35,h:0.35,color:'#CC3300',icon:'🔌', round:true},
  {cat:'現場-電気',name:'延長コード',   w:0.3, h:0.3,  color:'#AA2200', icon:'🔌', round:true},
  {cat:'現場-電気',name:'分電盤(仮設)', w:0.4, h:0.6,  color:'#888820', icon:'⚡'},
  {cat:'現場-電気',name:'発電機',       w:0.8, h:0.5,  color:'#556655', icon:'⚡'},
  // 空調・環境
  {cat:'現場-環境',name:'扇風機',       w:0.45,h:0.45, color:'#5588BB', icon:'🌀', round:true},
  {cat:'現場-環境',name:'工業扇(大)',   w:0.7, h:0.7,  color:'#336699', icon:'🌀', round:true},
  {cat:'現場-環境',name:'スポットクーラー',w:0.45,h:0.45,color:'#4488AA',icon:'❄'},
  {cat:'現場-環境',name:'石油ストーブ', w:0.4, h:0.4,  color:'#CC4400', icon:'🔥', round:true},
  {cat:'現場-環境',name:'ガスストーブ', w:0.5, h:0.4,  color:'#BB3300', icon:'🔥'},
  {cat:'現場-環境',name:'空気清浄機',   w:0.3, h:0.3,  color:'#7799BB', icon:'💨'},
  {cat:'現場-環境',name:'除湿機',       w:0.35,h:0.35, color:'#6688AA', icon:'💧'},
  // 資材・梱包
  {cat:'現場-資材',name:'段ボール S',   w:0.4, h:0.4,  color:'#C8A060', icon:'📦'},
  {cat:'現場-資材',name:'段ボール M',   w:0.6, h:0.5,  color:'#C8A060', icon:'📦'},
  {cat:'現場-資材',name:'段ボール L',   w:0.8, h:0.6,  color:'#C8A060', icon:'📦'},
  {cat:'現場-資材',name:'段ボール(積み)',w:0.6, h:0.6,  color:'#B89050', icon:'📦'},
  {cat:'現場-資材',name:'資材コンテナ S',w:0.6,h:0.4,  color:'#3366AA', icon:'🗃'},
  {cat:'現場-資材',name:'資材コンテナ M',w:1.0,h:0.6,  color:'#3366AA', icon:'🗃'},
  {cat:'現場-資材',name:'資材コンテナ L',w:1.2,h:0.8,  color:'#224488', icon:'🗃'},
  {cat:'現場-資材',name:'一斗缶',       w:0.3, h:0.3,  color:'#778899', icon:'🪣'},
  {cat:'現場-資材',name:'ドラム缶',     w:0.6, h:0.6,  color:'#445566', icon:'🪣', round:true},
  {cat:'現場-資材',name:'ガスボンベ',   w:0.25,h:0.25, color:'#557755', icon:'⚗', round:true},
  {cat:'現場-資材',name:'プロパンボンベ',w:0.35,h:0.35,color:'#445533', icon:'⚗', round:true},
  // 工具・作業
  {cat:'現場-工具',name:'工具箱(大)',   w:0.8, h:0.4,  color:'#CC3300', icon:'🧰'},
  {cat:'現場-工具',name:'工具箱(小)',   w:0.5, h:0.3,  color:'#CC3300', icon:'🧰'},
  {cat:'現場-工具',name:'ツールカート', w:0.5, h:0.7,  color:'#AA2200', icon:'🧰'},
  {cat:'現場-工具',name:'作業台(鉄)',   w:1.8, h:0.75, color:'#667788', icon:'🔧'},
  {cat:'現場-工具',name:'万力台',       w:0.4, h:0.4,  color:'#556677', icon:'🔧'},
  {cat:'現場-工具',name:'グラインダー台',w:0.6,h:0.45, color:'#445566', icon:'⚙'},
  // 安全・表示
  {cat:'現場-安全',name:'カラーコーン',  w:0.3, h:0.3,  color:'#FF6600', icon:'⚠', round:true},
  {cat:'現場-安全',name:'カラーコーン(4)',w:1.2,h:0.3,  color:'#FF6600', icon:'⚠'},
  {cat:'現場-安全',name:'バリケード',    w:1.2, h:0.3,  color:'#FF8800', icon:'🚧'},
  {cat:'現場-安全',name:'安全標識板',    w:0.6, h:0.6,  color:'#DDAA00', icon:'⚠'},
  {cat:'現場-安全',name:'消火器',        w:0.2, h:0.2,  color:'#DD2222', icon:'🧯', round:true},
  {cat:'現場-安全',name:'消火器BOX',     w:0.4, h:0.4,  color:'#CC1111', icon:'🧯'},
  {cat:'現場-安全',name:'AED',           w:0.25,h:0.2,  color:'#DD4400', icon:'❤'},
  // 特殊
  {cat:'現場-特殊',name:'クリーンラック',w:0.9, h:0.45, color:'#88AACC', icon:'📦'},
  {cat:'現場-特殊',name:'冷凍コンテナ',  w:1.8, h:1.2,  color:'#4488CC', icon:'🧊'},
  {cat:'現場-特殊',name:'プレハブ小屋',  w:2.4, h:3.6,  color:'#8899AA', icon:'🏠'},
  {cat:'現場-特殊',name:'仮設トイレ',    w:1.0, h:1.2,  color:'#668899', icon:'🚽'},
  {cat:'現場-特殊',name:'水タンク',      w:0.6, h:0.6,  color:'#3399BB', icon:'💧', round:true},
  {cat:'現場-特殊',name:'高圧洗浄機',    w:0.5, h:0.5,  color:'#3377AA', icon:'🔧'},
];

// ── オフィス用品 ──
const OFFICE_DEFS = [
  // PC・モバイル
  {cat:'PC・モバイル', name:'ノートPC 15"',    w:0.38,h:0.26, color:'#445566', icon:'💻'},
  {cat:'PC・モバイル', name:'ノートPC 13"',    w:0.30,h:0.22, color:'#445566', icon:'💻'},
  {cat:'PC・モバイル', name:'タブレット 10"',  w:0.25,h:0.18, color:'#556677', icon:'📱'},
  {cat:'PC・モバイル', name:'タブレット 7"',   w:0.20,h:0.14, color:'#556677', icon:'📱'},
  {cat:'PC・モバイル', name:'スマートフォン',  w:0.08,h:0.16, color:'#334455', icon:'📱'},
  {cat:'PC・モバイル', name:'デスクトップPC', w:0.20,h:0.42, color:'#3a5a7a', icon:'🖥'},
  {cat:'PC・モバイル', name:'Mac mini',        w:0.20,h:0.20, color:'#8899aa', icon:'🖥'},
  {cat:'PC・モバイル', name:'Raspberry Pi',    w:0.09,h:0.06, color:'#cc2244', icon:'💻'},
  {cat:'PC・モバイル', name:'ドッキングST',    w:0.20,h:0.12, color:'#334466', icon:'🔌'},
  {cat:'PC・モバイル', name:'USBハブ',         w:0.12,h:0.05, color:'#445577', icon:'🔌'},
  // モニター
  {cat:'モニター',    name:'モニター 27"',     w:0.62,h:0.10, color:'#223344', icon:'🖥'},
  {cat:'モニター',    name:'モニター 24"',     w:0.56,h:0.10, color:'#223344', icon:'🖥'},
  {cat:'モニター',    name:'モニター 21"',     w:0.48,h:0.10, color:'#223344', icon:'🖥'},
  {cat:'モニター',    name:'4Kモニター 32"',   w:0.72,h:0.10, color:'#112233', icon:'🖥'},
  {cat:'モニター',    name:'モニターアーム',   w:0.08,h:0.08, color:'#556677', icon:'🔧'},
  {cat:'モニター',    name:'プロジェクター',   w:0.35,h:0.28, color:'#5a3a1a', icon:'📽'},
  {cat:'モニター',    name:'電子黒板 65"',     w:1.45,h:0.10, color:'#1a2a3a', icon:'📺'},
  {cat:'モニター',    name:'電子黒板 86"',     w:1.90,h:0.10, color:'#1a2a3a', icon:'📺'},
  // 入力デバイス
  {cat:'入力デバイス',name:'キーボード(有線)', w:0.44,h:0.15, color:'#334455', icon:'⌨'},
  {cat:'入力デバイス',name:'キーボード(無線)', w:0.42,h:0.14, color:'#445566', icon:'⌨'},
  {cat:'入力デバイス',name:'マウス(有線)',     w:0.07,h:0.12, color:'#334455', icon:'🖱'},
  {cat:'入力デバイス',name:'マウス(無線)',     w:0.07,h:0.12, color:'#445566', icon:'🖱'},
  {cat:'入力デバイス',name:'テンキー',         w:0.13,h:0.19, color:'#334455', icon:'🔢'},
  {cat:'入力デバイス',name:'トラックパッド',   w:0.16,h:0.12, color:'#778899', icon:'⬜'},
  {cat:'入力デバイス',name:'ペンタブ M',       w:0.28,h:0.18, color:'#222233', icon:'✏'},
  {cat:'入力デバイス',name:'ゲームパッド',     w:0.16,h:0.10, color:'#223344', icon:'🎮'},
  // 印刷・スキャン
  {cat:'印刷・スキャン',name:'レーザープリンタ',w:0.45,h:0.40,color:'#b8860b',icon:'🖨'},
  {cat:'印刷・スキャン',name:'インクジェット', w:0.44,h:0.35, color:'#cc9900', icon:'🖨'},
  {cat:'印刷・スキャン',name:'複合機(A4)',      w:0.50,h:0.45, color:'#aa7700', icon:'🖨'},
  {cat:'印刷・スキャン',name:'複合機(A3)',      w:0.65,h:0.65, color:'#996600', icon:'🖨'},
  {cat:'印刷・スキャン',name:'ラベルプリンタ', w:0.18,h:0.12, color:'#ccaa00', icon:'🖨'},
  {cat:'印刷・スキャン',name:'フラットベッドSC',w:0.44,h:0.30,color:'#bbaa20',icon:'📄'},
  {cat:'印刷・スキャン',name:'ドキュメントSC',  w:0.30,h:0.15, color:'#bbaa20', icon:'📄'},
  {cat:'印刷・スキャン',name:'バーコードリーダ',w:0.06,h:0.16, color:'#445566', icon:'📊'},
  // ネットワーク機器
  {cat:'ネット機器',  name:'Wi-Fiルーター',    w:0.22,h:0.18, color:'#2255aa', icon:'📡'},
  {cat:'ネット機器',  name:'アクセスポイント', w:0.20,h:0.20, color:'#2266bb', icon:'📡', round:true},
  {cat:'ネット機器',  name:'L2スイッチ 8P',   w:0.28,h:0.11, color:'#1a4488', icon:'🌐'},
  {cat:'ネット機器',  name:'L2スイッチ 24P',  w:0.44,h:0.11, color:'#1a4488', icon:'🌐'},
  {cat:'ネット機器',  name:'L3スイッチ',       w:0.44,h:0.18, color:'#113366', icon:'🌐'},
  {cat:'ネット機器',  name:'NAS(2bay)',        w:0.10,h:0.15, color:'#223355', icon:'💾'},
  {cat:'ネット機器',  name:'NAS(4bay)',        w:0.18,h:0.20, color:'#223355', icon:'💾'},
  {cat:'ネット機器',  name:'UPS(小)',           w:0.15,h:0.25, color:'#333344', icon:'🔋'},
  {cat:'ネット機器',  name:'UPS(ラック)',       w:0.48,h:0.09, color:'#222233', icon:'🔋'},
  {cat:'ネット機器',  name:'ONU/モデム',        w:0.17,h:0.10, color:'#334488', icon:'📡'},
  {cat:'ネット機器',  name:'サーバー 1U',      w:0.48,h:0.48, color:'#334455', icon:'🖥'},
  // 音響・映像
  {cat:'音響・映像',  name:'WEBカメラ',        w:0.08,h:0.05, color:'#223344', icon:'📷'},
  {cat:'音響・映像',  name:'会議用カメラ',      w:0.15,h:0.10, color:'#1a2a3a', icon:'📷'},
  {cat:'音響・映像',  name:'スピーカー(小)',    w:0.12,h:0.12, color:'#444444', icon:'🔊', round:true},
  {cat:'音響・映像',  name:'会議用SPK',         w:0.20,h:0.20, color:'#333333', icon:'🔊', round:true},
  {cat:'音響・映像',  name:'ヘッドセット',      w:0.18,h:0.18, color:'#444455', icon:'🎧', round:true},
  {cat:'音響・映像',  name:'マイク(置型)',      w:0.08,h:0.08, color:'#333344', icon:'🎤', round:true},
  {cat:'音響・映像',  name:'マイク(スタンド)',  w:0.12,h:0.12, color:'#222233', icon:'🎤'},
  {cat:'音響・映像',  name:'HDMIスイッチャー', w:0.16,h:0.10, color:'#334455', icon:'📺'},
  {cat:'音響・映像',  name:'映像キャプチャ',   w:0.10,h:0.07, color:'#223344', icon:'📹'},
  // 電源・ケーブル管理
  {cat:'電源管理',    name:'電源タップ 4口',   w:0.30,h:0.06, color:'#445544', icon:'🔌'},
  {cat:'電源管理',    name:'電源タップ 6口',   w:0.40,h:0.06, color:'#445544', icon:'🔌'},
  {cat:'電源管理',    name:'電源タップ 8口',   w:0.50,h:0.06, color:'#445544', icon:'🔌'},
  {cat:'電源管理',    name:'ケーブルBOX',      w:0.25,h:0.12, color:'#556655', icon:'📦'},
  {cat:'電源管理',    name:'ケーブルトレー',   w:0.60,h:0.10, color:'#667766', icon:'📦'},
  {cat:'電源管理',    name:'ACアダプタ(大)',   w:0.09,h:0.06, color:'#333333', icon:'🔌'},
  {cat:'電源管理',    name:'充電ステーション', w:0.25,h:0.20, color:'#334455', icon:'🔋'},
  // 文具・事務用品
  {cat:'事務用品',    name:'デスクマット',     w:0.80,h:0.40, color:'#2a3a2a', icon:'📋'},
  {cat:'事務用品',    name:'モニタースタンド', w:0.35,h:0.20, color:'#556677', icon:'🖥'},
  {cat:'事務用品',    name:'書類トレー 3段',   w:0.36,h:0.28, color:'#88aacc', icon:'📂'},
  {cat:'事務用品',    name:'書類トレー 1段',   w:0.36,h:0.10, color:'#88aacc', icon:'📂'},
  {cat:'事務用品',    name:'ファイルBOX',      w:0.12,h:0.32, color:'#cc8844', icon:'📁'},
  {cat:'事務用品',    name:'ファイルBOX 5連',  w:0.60,h:0.32, color:'#cc8844', icon:'📁'},
  {cat:'事務用品',    name:'卓上カレンダー',   w:0.15,h:0.10, color:'#aa3322', icon:'📅'},
  {cat:'事務用品',    name:'レタートレー',     w:0.32,h:0.24, color:'#aabbcc', icon:'📋'},
  {cat:'事務用品',    name:'ペン立て',         w:0.10,h:0.10, color:'#778899', icon:'✏', round:true},
  {cat:'事務用品',    name:'ステープラー(大)', w:0.22,h:0.08, color:'#888888', icon:'📎'},
  {cat:'事務用品',    name:'電卓(卓上)',        w:0.20,h:0.14, color:'#556677', icon:'🔢'},
  {cat:'事務用品',    name:'シール貼り機',     w:0.25,h:0.18, color:'#667788', icon:'📎'},
  // 情報機器・通信
  {cat:'通信機器',    name:'固定電話機',       w:0.22,h:0.18, color:'#887766', icon:'📞'},
  {cat:'通信機器',    name:'IP電話機',         w:0.22,h:0.18, color:'#667788', icon:'📞'},
  {cat:'通信機器',    name:'FAX複合機',        w:0.40,h:0.35, color:'#998877', icon:'📠'},
  {cat:'通信機器',    name:'PBX/主装置',       w:0.30,h:0.25, color:'#556655', icon:'📡'},
  {cat:'通信機器',    name:'インターホン子機', w:0.10,h:0.15, color:'#445566', icon:'🔔'},
  {cat:'通信機器',    name:'業務用無線機',     w:0.06,h:0.14, color:'#334455', icon:'📻'},
  // セキュリティ
  {cat:'セキュリティ',name:'ICカードリーダー',w:0.09,h:0.13, color:'#334466', icon:'🔐'},
  {cat:'セキュリティ',name:'指紋認証リーダー',w:0.07,h:0.10, color:'#223355', icon:'🔐'},
  {cat:'セキュリティ',name:'監視カメラ(固定)',w:0.10,h:0.10, color:'#222233', icon:'📷', round:true},
  {cat:'セキュリティ',name:'監視カメラ(ドーム)',w:0.12,h:0.12,color:'#222233',icon:'📷',round:true},
  {cat:'セキュリティ',name:'録画装置(DVR)',    w:0.43,h:0.28, color:'#111122', icon:'💾'},
  // 計測・検査機器
  {cat:'計測機器',    name:'デジタルノギス',   w:0.22,h:0.04, color:'#667788', icon:'📏'},
  {cat:'計測機器',    name:'マルチメーター',   w:0.09,h:0.18, color:'#aa6633', icon:'⚡'},
  {cat:'計測機器',    name:'オシロスコープ',   w:0.32,h:0.22, color:'#335533', icon:'📊'},
  {cat:'計測機器',    name:'温湿度計',         w:0.08,h:0.10, color:'#4488aa', icon:'🌡'},
  {cat:'計測機器',    name:'ラベルライター',   w:0.18,h:0.08, color:'#cc9900', icon:'📝'},
  {cat:'計測機器',    name:'ICテスター',       w:0.10,h:0.07, color:'#334455', icon:'🔧'},
  // 整理・保管
  {cat:'整理・保管',  name:'CD/DVDケース',    w:0.14,h:0.14, color:'#556688', icon:'💿'},
  {cat:'整理・保管',  name:'メディアBOX',     w:0.35,h:0.25, color:'#445566', icon:'📦'},
  {cat:'整理・保管',  name:'鍵BOX',           w:0.20,h:0.30, color:'#887733', icon:'🔑'},
  {cat:'整理・保管',  name:'金庫(小)',         w:0.35,h:0.30, color:'#445544', icon:'🔒'},
  {cat:'整理・保管',  name:'書類シュレッダー',w:0.35,h:0.40, color:'#556655', icon:'🗑'},
  {cat:'整理・保管',  name:'ゴミ箱(卓上)',    w:0.18,h:0.18, color:'#778877', icon:'🗑', round:true},
  {cat:'整理・保管',  name:'リサイクルBOX',   w:0.30,h:0.30, color:'#4a8a5a', icon:'♻'},
  {cat:'整理・保管',  name:'マガジンラック',  w:0.25,h:0.35, color:'#886644', icon:'📚'},
];
window._opOfficeDefs = OFFICE_DEFS;   // 物品リスト出力が分類を調べるために参照