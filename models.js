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
  ]
};
