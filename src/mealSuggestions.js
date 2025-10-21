
const mealSuggestions = {
  breakfast: [
    {
      name: "Bánh mì ốp la",
      calories: 270,
      recipe: "Bánh mì baguette, 2 quả trứng ốp la (chiên ít dầu), dưa leo thái lát, chút pate (tùy thích), hành lá hoặc hành phi. Ướp tiêu và cho tương ớt nếu thích. Kẹp trứng nóng vào bánh mì và ăn ngay.",
      time: "10 phút",
      price: "20.000₫",
      image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/banh_mi_op_la.jpg"
    },
    {
      name: "Cơm chiên",
      calories: 380,
      recipe: "1 chén cơm nguội, 1 quả trứng, ít đậu que và đậu hà lan chần sơ. Phi hành tỏi, xào đậu, thêm cơm, đẩy sang 1 bên, đổ trứng và trộn đều, nêm nước mắm, tiêu và chút dầu hào hoặc xì dầu. Xào đến khi cơm săn lại.",
      time: "15 phút",
      price: "30.000₫",
      image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/com_chien.jpg"
    },
    {
      name: "Sandwich trứng",
      calories: 300,
      recipe: "2 lát bánh sandwich, 1 quả trứng ốp la hoặc trứng chiên mỏng, 2 lát cà chua, vài lá xà lách. Phết một chút bơ hoặc mayonnaise, xếp trứng, cà chua và xà lách vào giữa, nêm muối tiêu vừa ăn.",
      time: "15 phút",
      price: "30.000₫",
      image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/sandwich_trung.jpg"
    },
    {
      name: "Cơm nắm",
      calories: 400,
      recipe: "Nửa chén cơm nắm chặt, ít tôm luộc xé hoặc tôm rang; 1 ít thịt nguội thái lát mỏng; sốt làm từ tương ớt + dầu hào + chút nước mắm. Gói cơm nắm trong lá chuối hoặc màng bọc, chấm cùng sốt khi ăn.",
      time: "15 phút",
      price: "25.000₫",
      image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/com_nam.jpg"
    }
  ],

  lunch: [
    {
      name: "Canh mồng tơi tôm & Cá thu sốt cà",
      calories: 70 + 180,
      time: "1h30p",
      price: "45.000₫",
      dishes: [
        {
          name: "Canh mồng tơi tôm",
          recipe: "Mồng tơi rửa sạch, tôm bóc vỏ, nấu nước dùng từ xương hoặc nước lọc, nêm mắm, tiêu. Cho tôm vào trước, sau khi tôm gần chín cho mồng tơi vào nấu nhanh, thêm hành lá và tắt bếp.",
          time: "1h30p",
          price: "45.000₫",
          calories: 180,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/canh_mong_toi_tom.jpg"
        },
        {
          name: "Cá thu sốt cà",
          recipe: "Cá thu rửa sạch, chiên sơ, xào sốt cà: phi hành thơm, cho cà chua băm vào nấu tới nhừ, nêm nước mắm, đường, cho cá vào rim cho thấm. Thêm hành lá/tiêu khi dọn.",
          time: "1h30p",
          price: "45.000₫",
          calories: 250,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/ca_thu_sot_ca.jpg"
        }
      ]
    },
    {
      name: "Đậu que xào thịt bò & Canh mướp tôm",
      calories: 200 + 100,
      time: "30p",
      price: "35.000₫",
      dishes: [
        {
          name: "Đậu que xào thịt bò",
          recipe: "Thịt bò thái mỏng, ướp tiêu, nước mắm, chút đường. Đậu que tước gân, chần sơ. Phi tỏi, xào thịt bò tới săn, cho đậu que vào xào nhanh, nêm lại vừa ăn.",
          time: "30p",
          price: "35.000₫",
          calories: 200,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/dau_que_xao_thit_bo.jpg"
        },
        {
          name: "Canh mướp tôm",
          recipe: "Mướp gọt vỏ, cắt khúc; tôm bóc vỏ. Nấu nước dùng, cho tôm vào trước, khi tôm chín cho mướp vào nêm mắm tiêu, thêm hành lá trước khi tắt bếp.",
          time: "30p",
          price: "35.000₫",
          calories: 100,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/canh_muop_tom.jpg"
        }
      ]
    },
    {
      name: "Thịt heo kho trứng cút & Canh cà chua trứng",
      calories: 350 + 120,
      time: "1h30p",
      price: "35.000₫",
      dishes: [
        {
          name: "Thịt heo kho trứng cút",
          recipe: "Thịt heo (ba chỉ) cắt khúc, ướp đường cho thắng màu, thêm nước dừa, nước mắm, tiêu, kho nhỏ lửa tới khi thịt mềm và nước ăn sánh, cho trứng cút đã luộc vào kho cùng để ngấm gia vị.",
          time: "1h30p",
          price: "35.000₫",
          calories: 350,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/thit_heo_kho_trung_cut.jpg"
        },
        {
          name: "Canh cà chua trứng",
          recipe: "Cà chua bổ múi, xào sơ với hành; đổ nước, khi sôi đánh trứng vào tạo vân, nêm muối đường, thêm hành lá và tiêu.",
          time: "15-20p",
          price: "35.000₫",
          calories: 120,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/canh_ca_chua_trung.jpg"
        }
      ]
    },
    {
      name: "Thịt bò xào ớt chuông & Canh cải thìa bò bằm",
      calories: 280 + 100,
      time: "1h",
      price: "40.000₫",
      dishes: [
        {
          name: "Thịt bò xào ớt chuông",
          recipe: "Thịt bò thái mỏng, ớt chuông cắt miếng, phi hành thơm, xào bò nhanh lửa lớn để thịt mềm; nêm nước mắm, tiêu, chút dầu hào hoặc xì dầu cho màu.",
          time: "1h",
          price: "40.000₫",
          calories: 280,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/thit_bo_xao_ot_chuong.jpg"
        },
        {
          name: "Canh cải thìa bò bằm",
          recipe: "Cải thìa cắt khúc, thịt bò bằm xào sơ với hành, nêm gia vị rồi cho vào nước dùng, nấu sôi nhẹ, nêm muối và rắc tiêu trước khi dọn.",
          time: "20-30p",
          price: "40.000₫",
          calories: 100,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/canh_cai_thia_bo_bam.jpg"
        }
      ]
    },
    {
      name: "Cá cơm rim & Canh đu đủ sườn",
      calories: 230 + 150,
      time: "1h30p",
      price: "40.000₫",
      dishes: [
        {
          name: "Cá cơm rim",
          recipe: "Cá cơm rửa sạch, chiên sơ, rim với nước mắm, đường, tiêu và ớt cho thấm. Rim tới khi sốt sệt và cá thấm gia vị.",
          time: "1h30p",
          price: "40.000₫",
          calories: 230,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/ca_com_rim.jpg"
        },
        {
          name: "Canh đu đủ sườn",
          recipe: "Đu đủ xanh gọt vỏ, bổ miếng, sườn heo chặt khúc, ninh nước dùng cho sườn mềm rồi cho đu đủ vào ninh tới khi chín, nêm muối, tiêu và hành lá.",
          time: "1h30p",
          price: "40.000₫",
          calories: 150,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/canh_du_du_suon.jpg"
        }
      ]
    }
  ],

  dinner: [
    {
      name: "Canh bí đỏ nấu tôm & Thịt heo xào súp lơ",
      calories: 200 + 250,
      time: "1h",
      price: "40.000₫",
      dishes: [
        {
          name: "Canh bí đỏ nấu tôm",
          recipe: "Bí đỏ gọt vỏ, cắt miếng; tôm bóc vỏ. Nấu nước dùng, cho bí đỏ vào hầm mềm, sau đó cho tôm vào nấu vừa chín, nêm mắm, tiêu và hành lá.",
          time: "1h",
          price: "40.000₫",
          calories: 200,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/canh_bi_do_nau_tom.jpg"
        },
        {
          name: "Thịt heo xào súp lơ",
          recipe: "Thịt ba chỉ heo thái lát mỏng, súp lơ tách miếng, phi tỏi rồi xào thịt tới săn, cho súp lơ vào xào nhanh, nêm nước mắm, tiêu và chút dầu hào.",
          time: "30-40p",
          price: "40.000₫",
          calories: 250,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/thit_heo_xao_sup_lo.jpg"
        }
      ]
    },
    {
      name: "Canh chua cá lóc & Rau muống xào tỏi & Thịt heo luộc chấm mắm",
      calories: 250 + 220 + 180,
      time: "2h",
      price: "50.000₫",
      dishes: [
        {
          name: "Canh chua cá lóc",
          recipe: "Cá lóc làm sạch, nấu với đu đủ, thơm, bạc hà, giá, cà chua, me hoặc giấm cho vị chua, nêm đường, muối, nước mắm. Thêm rau ngổ, ớt trước khi dọn.",
          time: "2h",
          price: "50.000₫",
          calories: 250,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/canh_chua_ca_loc.jpg"
        },
        {
          name: "Rau muống xào tỏi",
          recipe: "Rau muống rửa sạch, chẻ bớt nếu cần, phi tỏi thơm, xào nhanh với lửa lớn, nêm muối và một chút nước mắm, dọn nóng.",
          time: "10-15p",
          price: "50.000₫",
          calories: 120,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/rau_muong_xao_toi.jpg"
        },
        {
          name: "Thịt heo luộc chấm mắm",
          recipe: "Thịt heo (ba chỉ hoặc nạc) luộc chín tới, thái lát, dọn kèm chén nước mắm pha: nước mắm, tỏi, ớt, đường, chanh và chút nước sôi để nguội.",
          time: "20-30p",
          price: "50.000₫",
          calories: 180,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/thit_heo_luoc_cham_mam.jpg"
        }
      ]
    },
    {
      name: "Canh rau má nấu tôm & Khổ qua xào trứng",
      calories: 120 + 130,
      time: "1h",
      price: "35.000₫",
      dishes: [
        {
          name: "Canh rau má nấu tôm",
          recipe: "Rau má rửa sạch, tôm bóc vỏ. Nấu nước dùng, cho tôm vào trước, sau đó cho rau má vào nấu nhanh (không nấu lâu để rau má mất chất), nêm mắm và tiêu.",
          time: "1h",
          price: "35.000₫",
          calories: 120,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/canh_rau_ma_nau_tom.jpg"
        },
        {
          name: "Khổ qua xào trứng",
          recipe: "Khổ qua bổ, bỏ hột (tùy thích), xào nhanh với dầu, thêm trứng đánh tan, đảo đều tới khi trứng chín, nêm muối và tiêu.",
          time: "20-25p",
          price: "35.000₫",
          calories: 130,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/kho_qua_xao_trung.jpg"
        }
      ]
    },
    {
      name: "Canh rau dền bò bằm & Đậu hũ sốt cà chua",
      calories: 150 + 200,
      time: "1h",
      price: "35.000₫",
      dishes: [
        {
          name: "Canh rau dền bò bằm",
          recipe: "Rau dền rửa sạch, bò bằm xào sơ với hành tỏi, cho vào nước dùng, nêm muối tiêu và nấu tới khi rau mềm. Thêm hành lá trước khi dọn.",
          time: "1h",
          price: "35.000₫",
          calories: 150,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/canh_rau_den_bo_bam.jpg"
        },
        {
          name: "Đậu hũ sốt cà chua",
          recipe: "Đậu hũ cắt miếng chiên vàng hoặc áp chảo, làm sốt cà chua: phi hành, cho cà chua băm vào nấu nhuyễn, nêm đường muối, cho đậu hũ vào rim để thấm sốt.",
          time: "30-40p",
          price: "35.000₫",
          calories: 200,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/dau_hu_sot_ca_chua.jpg"
        }
      ]
    },
    {
      name: "Gà kho & Canh bầu nấu tôm",
      calories: 300 + 150,
      time: "1h30p",
      price: "40.000₫",
      dishes: [
        {
          name: "Gà kho",
          recipe: "Gà (đùi hoặc cắt miếng) ướp tiêu, nước mắm, đường, nước dừa (nếu có), kho liu riu tới khi nước sệt và gà thấm gia vị.",
          time: "1h30p",
          price: "40.000₫",
          calories: 150,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/ga_kho.jpg"
        },
        {
          name: "Canh bầu nấu tôm",
          recipe: "Bầu gọt vỏ, cắt khúc, tôm bóc vỏ; nấu nước dùng, cho tôm vào nấu trước, tiếp theo cho bầu vào ninh tới khi mềm, nêm muối tiêu và hành lá.",
          time: "1h30p",
          price: "40.000₫",
          calories: 150,
          image: "C:/Users/phana/Desktop/tài liệu/Design thinking/Protocol/Ảnh món ăn/canh_bau_nau_tom.jpg"
        }
      ]
    }
  ],

  snacks: [
    {
      name: "Phở bò (1 tô)",
      calories: 350,
      recipe: "Nấu nước dùng từ xương bò, thảo mộc (quế, hồi, gừng), bánh phở, thịt bò thái lát chín vừa (tái hoặc chín), hành, rau thơm và giá. Nêm mắm, tiêu và trang trí với chanh, ớt.",
      time: "30 phút",
      price: "45.000₫",
      image: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Pho-Beef-Noodle-Soup.jpg"
    },
    {
      name: "Bánh mì ốp la (1 ổ)",
      calories: 250,
      recipe: "Bánh mì baguette, 1 trứng ốp la, dưa leo, pate, tương ớt. Chiên trứng với ít dầu rồi kẹp vào bánh mì, thêm rau nếu thích.",
      time: "10 phút",
      price: "20.000₫",
      image: "https://upload.wikimedia.org/wikipedia/commons/0/09/Banh_mi_op_la.jpg"
    }
  ]
};

export default mealSuggestions;
