window.OP_MODELS = {
  base: 'models/',
  rules: [
    // ── オフィス基本 ──
    { re: /^デスク W(120|140|160)$/,                       file: 'desk_steel.glb' },
    { re: /^(オフィスチェア|ハイバックチェア)$/,            file: 'chair_office.glb' },
    { re: /^キャビネット$/,                                file: 'cabinet_steel.glb' },
    { re: /^個人ロッカー\(小-2連\)$/,                       file: 'locker_small.glb', repeatY: 2 },
    { re: /^個人ロッカー/,                                 file: 'locker_small.glb' },
    { re: /^ロッカー 3連$/,                                file: 'locker_3row_steel.glb' },
    { re: /^ロッカー 6連$/,                                file: 'locker_3row_steel.glb', repeatX: 2 },
    { re: /^コピー機$|^複合機\(A3\)$/,                     file: 'copier_desktop.glb' },
    { re: /^(インクジェット|レーザープリンタ|複合機\(A4\))/, file: 'printer_home.glb' },
    { re: /^(電話機|固定電話機|IP電話機)$/,                file: 'phone_office_white.glb' },
    { re: /^ノートPC/,                                     file: 'laptop_black.glb' },
    { re: /^デスクマット$/,                                file: 'deskmat_green.glb' },

    // ── 会議・作業・倉庫 ──
    { re: /^会議テーブル/,                                 file: 'table_meeting_folding.glb' },
    { re: /^作業台/,                                       file: 'workbench_steel.glb' },
    { re: /^台車\(平台\)$/,                              file: 'cart_flat.glb' },
    { re: /^脚立/,                                         file: 'ladder_alu.glb' },
    { re: /^冷蔵庫$/,                                      file: 'fridge_retro.glb' },
    { re: /^ホワイトボード$/,                              file: 'whiteboard_wall.glb' },

    // ── 追加備品・家電・構造 ──
    { re: /^扇風機/,                                       file: 'fan_home.glb' },
    { re: /^空気清浄機$/,                                  file: 'air_purifier.glb' },
    { re: /^ドア\(開き戸・逆\)$/,                        file: 'door_swing_white.glb', flipX: true },
    { re: /^ドア\(開き戸\)$/,                            file: 'door_swing_white.glb' },
    { re: /^ゴミ箱 90L|^リサイクルBOX$/,                   file: 'trash_90l_open.glb' },
    { re: /^ゴミ箱/,                                       file: 'trash_45l_lid.glb' },
    { re: /^電子レンジ$/,                                  file: 'microwave_oven.glb' },
    { re: /^(電気ポット|コーヒーメーカー)$/,               file: 'kettle_electric_pot.glb' },
    { re: /^洗面台$/,                                      file: 'washbasin_unit.glb' },
    { re: /^パーティション/,                               file: 'partition_low.glb' },
    { re: /シュレッダー/,                                  file: 'shredder_office.glb' },
    { re: /^サーバーラック$/,                              file: 'server_rack.glb' },
    { re: /^消火器$/,                                      file: 'fire_extinguisher.glb' },
    { re: /^観葉植物/,                                     file: 'plant_potted.glb' },
    { re: /^傘立て$/,                                      file: 'umbrella_stand.glb' },

    // ── 現場備品 ──
    { re: /^段ボール/,                                     file: 'cardboard_box.glb' },
    { re: /^カラーコーン/,                                 file: 'safety_cone.glb' },
    { re: /(バリケード|トラ柵|安全柵|工事用柵|コーンバー)/, file: 'barricade_yellow.glb' },
    { re: /(立入禁止|フロアスタンド|A型看板|安全標識板)/,  file: 'caution_stand_yellow.glb' },

    // ── モニター（大きい/具体的なものを先に） ──
    { re: /4Kモニター.*32|モニター.*32/,                   file: 'monitor_32_4k.glb' },
    { re: /モニター.*27/,                                  file: 'monitor_27.glb' },
    { re: /モニター.*24/,                                  file: 'monitor_24.glb' },
    { re: /モニター.*21/,                                  file: 'monitor_21.glb' },
    { re: /^モニター$/,                                    file: 'monitor_24.glb' },

    // ── 本棚（幅指定を先に） ──
    { re: /^本棚.*W180/,                                  file: 'bookshelf_w180.glb' },
    { re: /^本棚.*W120/,                                  file: 'bookshelf_w120.glb' },
    { re: /^本棚.*W90/,                                   file: 'bookshelf_w90.glb' },
    { re: /^本棚/,                                         file: 'bookshelf_w90.glb' },

    // ── 丸テーブル ──
    { re: /^丸テーブル.*M/,                                file: 'round_table_m.glb' },
    { re: /^丸テーブル.*S/,                                file: 'round_table_s.glb' },
    { re: /^丸テーブル/,                                   file: 'round_table_s.glb' },

    // ── ソファ ──
    { re: /(1人掛け|1P).*ソファ|ソファ.*(1人|1P)|^ラウンジチェア$/, file: 'sofa_1p.glb' },
    { re: /ソファ/,                                        file: 'sofa.glb' },

    // ── 袖机・ワゴン ──
    { re: /^袖机/,                                         file: 'side_cabinet.glb' },
    { re: /ワゴン/,                                        file: 'desk_wagon.glb' },

    // ── ドア（追加分） ──
    { re: /^ドア\(引き戸\)|引き戸|引き込み戸/,             file: 'door_sliding_white.glb' },
    { re: /^両開きドア/,                                   file: 'door_double_white.glb' },
  ]
};
