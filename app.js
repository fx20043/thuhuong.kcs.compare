const { useState } = React;

// Initial data
const initialList = [
  { vnName: "Bụp vang", sciName: "Abelmoschus moschatus Medik.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Cối xay", sciName: "Abutilon indicum (L.) Sweet", grassType: "Lá rộng", specificSeed: "Cây lâu năm", land: "Cây trồng cạn (chỉ trên cây lâu năm)" },
  { vnName: "Cỏ tai tượng ẩn", sciName: "Acalypha indica L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn (chỉ trên cây lâu năm)" },
  { vnName: "Cỏ xước", sciName: "Achyranthes aspera L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn (chỉ trên cây lâu năm)" },
  { vnName: "Đậu đồ sơn", sciName: "Aeschynomene americana L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Điền ma nhám", sciName: "Aeschynomene aspera L.", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Điền ma ấn", sciName: "Aeschynomene indica L.", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Cứt lợn", sciName: "Ageratum conyzoides L.", grassType: "Lá rộng", specificSeed: "Cây lâu năm", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Ráy", sciName: "Alocasia macrorrhizos (L.) G. Don", grassType: "Lá rộng", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Dền kiểng", sciName: "Alternanthera bettzickiana (Regel) Nichols.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Rau diếc , rau dệu", sciName: "Alternanthera sessilis (L.) A. DC.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Bút quả thon", sciName: "Alysicarpus bupleurifolius (L.) DC.", grassType: "Lá rộng", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Đậu vảy ốc, Đậu mũi mác, Me đất, The the", sciName: "Alysicarpus vaginalis (L.) DC.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Dền đuôi chồn, Dền lai Dam ruốc", sciName: "Amaranthus hybridus L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Dền gai", sciName: "Amaranthus spinosus L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Dền tía", sciName: "Amaranthus tricolor L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Dền cơm, dền xanh", sciName: "Amaranthus viridis L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Trai lá hoa, cỏ rươi lá bắc , cườm cườm", sciName: "Murdannia bracteata (C. B. Clarke) Kuntze ex J. K. Morton", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Thì là", sciName: "Anethum graveolens L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Ngải cứu dại", sciName: "Artemisia vulgaris L. var. indica (Willd.) DC.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ lá gừng", sciName: "Axonopus affinis Chase", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ lá gừng", sciName: "Axonopus compressus (Sw.) P.Beauv.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Bèo hoa dâu, bèo dâu", sciName: "Azolla pinnata R. Br.", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Rau đắng biển, kinh giới nước", sciName: "Bacopa monnieri (L.) Pennell.", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Mồng tơi", sciName: "Basella rubra L.", grassType: "Lá rộng", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Đơn buốt, song nha lông, xuyến chi", sciName: "Bidens pilosa L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Nam sâm, sâm đất, sâm quy bầu", sciName: "Boerhavia diffusa L.", grassType: "Lá rộng", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Cứt chuột, rung rúc", sciName: "Berchemia lineata (L.) DC.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ é, húng trắng", sciName: "Ocimum basilicum L. var. pilosum (Willd.) Benth.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Ruột gà có khớp", sciName: "Borreria articularis (L.f.) F. Williams", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Ruột gà cánh", sciName: "Borreria alata (Aubl.) DC.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Lông tây", sciName: "Brachiaria mutica (Forssk.) Stapf", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Vĩ thảo bò", sciName: "Brachiaria reptans (L.) Gardn. & C.Hubb.", grassType: "Hòa thảo", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Môn đốm", sciName: "Caladium bicolor (Ait.) Vent.", grassType: "Lá rộng", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Cúc dại", sciName: "Calotis gaudichaudii Gagnep.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Chuối hoa", sciName: "Canna indica L.", grassType: "Lá rộng", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Muồng cô binh", sciName: "Cassia leschenaultiana DC.", grassType: "Lá rộng", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Muồng tây", sciName: "Senna occidentalis (L.) Link", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Thảo quyết minh, muồng hôi", sciName: "Senna tora (L.) Roxb.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Mồng gà, mào gà trắng", sciName: "Celosia argentea L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Mào gà đỏ", sciName: "Celosia argentea L. var. cristata L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Cước, Cỏ cong", sciName: "Cenchrus brownii Roem. & Schult.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Rau má", sciName: "Centella asiatica (L.) Urb.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Tâm nhầy, cúc tím hồng", sciName: "Centratherum intermedium Less.", grassType: "Lá rộng", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Rau muối", sciName: "Chenopodium album L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Dầu giun, cỏ hôi, kinh giới đất", sciName: "Chenopodium ambrosioides L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ mật lông, lục lông", sciName: "Chloris barbata (L.) Sw.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ may", sciName: "Chrysopogon aciculatus (Retz.) Trin.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Hồ đằng bò, dây chìa vôi", sciName: "Cissus repens Lam.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Màng màng tím", sciName: "Cleome rutidosperma DC.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Màn màn hoa vàng, Sơn tiên, Mần ri", sciName: "Cleome viscosa L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Mò trắng, mò mâm xôi", sciName: "Clerodendrum philippinum Schauer var. symplex Wu et Fang", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Rau khúc ấn", sciName: "Gnaphalium indicum L.", grassType: "Lá rộng", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Húng chanh", sciName: "Coleus amboinicus (Lour.) Spreng.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Môn nước, khoai môn", sciName: "Colocasia esculenta (L.) Schott", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Đầu riều, thài lài lông", sciName: "Commelina benghalensis L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Rau trai, thài lài trắng", sciName: "Commelina diffusa Burm.f.", grassType: "Lá rộng", specificSeed: "", land: "Lúa, cây trồng cạn (đất ẩm)" },
  { vnName: "Đay, Bố, Đay quả tròn", sciName: "Corchorus capsularis L.", grassType: "Lá rộng", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Rau đay, Đay quả dài", sciName: "Corchorus olitorius L.", grassType: "Lá rộng", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Rau tàu bay", sciName: "Crassocephalum crepidioides (Benth.) S. Moore", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Muồng lá tròn, Lục lạc ba lá tròn", sciName: "Crotalaria pallida Ait.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cù đèn lông", sciName: "Croton hirtus L’. Hérit.", grassType: "Lá rộng", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Dương xỉ", sciName: "Cyclosorus parasiticus (L.) Farw.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn (chỉ trên cây lâu năm)" },
  { vnName: "Cỏ gà cỏ chỉ", sciName: "Cynodon dactylon (L.) Pers.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Lác ba đào, cói cạnh, cói tương gié rậm", sciName: "Cyperus compactus Retz.", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Cói hoa dẹp, cỏ cú lép, cú dẹp", sciName: "Cyperus compressus L.", grassType: "Năn lác", specificSeed: "", land: "Lúa, cây trồng cạn (đất ẩm)" },
  { vnName: "Cỏ chao, cói tò ty", sciName: "Cyperus difformis L.", grassType: "Năn lác", specificSeed: "", land: "Lúa, cây trồng cạn (đất ẩm)" },
  { vnName: "Cói hoa xoè, cỏ gấu nước", sciName: "Cyperus diffusus Vahl", grassType: "Năn lác", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "U du tia, cói bàn tay, lác tay", sciName: "Cyperus digitatus Roxb.", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "U du thưa, u du", sciName: "Cyperus distans L.f.", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Cú vàng trắng, cói trung bộ", sciName: "Cyperus fulvo-albescens T. Koyama", grassType: "Năn lác", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Cú cơm, cói đất chua, u du cơm", sciName: "Cyperus halpan L.", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Lác rận, cói gạo", sciName: "Cyperus iria L.", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Bạc đầu", sciName: "Cyperus kyllingia Endl.", grassType: "Năn lác", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ lác, cói, cói nước", sciName: "Cyperus malaccensis Lam.", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Cói lông, Cỏ gấu rừng, Gấu lông", sciName: "Cyperus pilosus Vahl", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Lác vòi dẹp, Cói vòi dẹp", sciName: "Cyperus platystylis R.Br.", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Lác dẹp, Cói dẹp", sciName: "Cyperus pulcherrimus Willd. Ex Kunth", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Cú nhỏ, cỏ củ chia", sciName: "Cyperus pumilus L.", grassType: "Năn lác", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Cói xạ, cú xạ", sciName: "Cyperus radians Nees & Mey. Ex Kunth", grassType: "Năn lác", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ gấu, cỏ cú", sciName: "Cyperus rotundus L.", grassType: "Năn lác", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Cỏ chân gà, chân vịt", sciName: "Dactyloctenium aegyptium (L.) Willd.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cà độc dược lùn", sciName: "Datura stramonium L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Tràng quả ba hoa, hàn the ba hoa", sciName: "Desmodium triflorum (L.) DC.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Tràng quả dị diệp, hàn the", sciName: "Desmodium heterophyllum (Willd.) DC.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Tế, vọt, Guột cứng", sciName: "Dicranopteris linearis (Burm.f.) Undrew", grassType: "Lá rộng", specificSeed: "", land: "Đất đồi thấp (chỉ trên cây trồng lâu năm)" },
  { vnName: "Túc hình rìa, Túc hình leo", sciName: "Digitaria ciliaris (Retz.)Koel.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Túc hình rìa, Túc hình leo", sciName: "Digitaria marginata Link.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ chân nhện", sciName: "Digitaria propinqua Gaudich.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Túc hình tơ", sciName: "Digitaria setigera Roth ex Roem. & Schult.", grassType: "Hòa thảo", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Khoai vạc, Củ cái, Củ mỡ", sciName: "Dioscorea alata L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn (chỉ trên cây lâu năm)" },
  { vnName: "Cỏ lồng vực cạn", sciName: "Echinochloa colona (L.) Link", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ lồng vực nước, bại thảo", sciName: "Echinochloa crus - galli (L.) Beauv.", grassType: "Hòa thảo", specificSeed: "", land: "Lúa" },
  { vnName: "Cỏ mực, nhọ nồi", sciName: "Eclipta prostrata (L.) L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Lục bình", sciName: "Eichhornia crassipes (Mart.) Solms.", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Côm trâu", sciName: "Elaeocarpus sylvestris (Lour.) Poir.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ năn (năng) kim", sciName: "Eleocharis acicularis (L.) Roem. & Schult.", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Năn ngọt, năn ống", sciName: "Eleocharis dulcis (Burm.f.) Trin. ex Hensch.", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Mần trầu", sciName: "Eleusine indica (L.) Gaertn", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Rau ngổ trâu, ngổ nước", sciName: "Enydra fluctuans Lour.", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Tinh thảo mảnh", sciName: "Eragrostis amabilis (L.) Wight & Arn.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ bông, xuân thảo mảnh", sciName: "Eragrostis tenella (L.) Beauv. ex Roem & Schult.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Cỏ dùi trống, cốc tinh thảo", sciName: "Eriocaulon sexangulare L.", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Yên bạch", sciName: "Eupatorium odoratum L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Cỏ sữa lông", sciName: "Euphorbia hirta L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ sữa lá nhỏ,vú sữa đất", sciName: "Euphorbia thymifolia L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Cỏ mủ, Đại kích dị diệp", sciName: "Euphorbia heterophylla L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ lác, cỏ tò te, cỏ chác", sciName: "Fimbristylis miliacea (L.) Vahl", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Cói quăn hai lá, Mao thư lưỡng phân", sciName: "Fimbristylis dichotoma (L.) Vahl", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Rau khúc nếp", sciName: "Gnaphalium polycaulon Pers.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Nở ngày đất", sciName: "Gomphrena celosioides Mart.", grassType: "Lá rộng", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Bách nhật, bách nhật hồng", sciName: "Gomphrena globosa L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ kê", sciName: "Hackelochloa granularis (L.) Kuntze", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cóc mẩn, lưỡi rắn", sciName: "Hedyotis corymbosa (L.) Lam.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "An điền bò", sciName: "Hedyotis diffusa Willd.", grassType: "Lá rộng", specificSeed: "", land: "Đất hoang (chỉ trên cây trồng lâu năm)" },
  { vnName: "Vòi voi", sciName: "Heliotropium indicum L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ mồm mỡ", sciName: "Hymenachne acutigluma (Steud.) Gilliland", grassType: "Hòa thảo", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Cỏ tranh", sciName: "Imperata cylindrica (L.) Beauv.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Rau dừa nước", sciName: "Ludwigia adscendens (L.) Hara", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Cói bạc đầu lá ngắn, cỏ đầu tròn", sciName: "Kyllinga brevifolia Rottb.", grassType: "Năn lác", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Cỏ bạc đầu", sciName: "Kyllinga nemoralis (Forst. et Forst.f.) Dandy ex Hutch et Dalz.", grassType: "Năn lác", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ môi", sciName: "Leersia hexandra Sw.", grassType: "Hòa thảo", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Bèo tấm", sciName: "Lemna L.", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Kèo nèo", sciName: "Limnocharis flava (L.) Buchenau", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Lữ đằng cẩn, , mẫu thảo", sciName: "Lindernia crustacea (L.) F. Muell.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Màn đất", sciName: "Lindernia antipoda (L.) Alston", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Màn rìa", sciName: "Lindernia ciliata (Colsm.) Penn.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Lữ đằng bò, rau chân vịt", sciName: "Lindernia procumbens (Krock.) Borb.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Rau mương", sciName: "Ludwigia octovalvis (Jacq.) P.H.Raven", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Cói cạnh", sciName: "Mariscus compactus (Retz.) Druce", grassType: "Năn lác", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cói dù", sciName: "Mariscus umbellatus Vahl", grassType: "Năn lác", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Cỏ bợ", sciName: "Marsilea quadrifolia L.", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Cây mua", sciName: "Melastoma candidum D. Don", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Trinh nữ", sciName: "Mimosa pudica L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn (chỉ trên cây lâu năm)" },
  { vnName: "Rau mác bao", sciName: "Monochoria vaginalis (Burm. f.) Presl.", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Hồng lô, cỏ lau", sciName: "Narenga porphyrocoma (Hance) Bor", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ ống máng", sciName: "Panicum bisulcatum Thunb.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ lá, San cặp, Đắng đôi", sciName: "Paspalum conjugatum Berg.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Ghi nê", sciName: "Panicum maximum Jacq.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Cỏ ống", sciName: "Panicum repens L.", grassType: "Hòa thảo", specificSeed: "", land: "Lúa, cây trồng cạn" },
  { vnName: "San nước", sciName: "Paspalum distichum L.", grassType: "Hòa thảo", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Cỏ trứng ếch, cỏ đắng", sciName: "Paspalum scrobiculatum L.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "San cát", sciName: "Paspalum vaginatum Sw.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Đuôi voi nhiều gié", sciName: "Pennisetum polystachion (L.) Schult.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn, đất hoang (chỉ trên cây lâu năm)" },
  { vnName: "Mã đề", sciName: "Plantago major L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Rau sam", sciName: "Portulaca oleracea L.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Vẩy ốc", sciName: "Rotala indica (Willd.) Koehne", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Lác hến", sciName: "Scirpus grossus L.f.", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Hến biển", sciName: "Scirpus litoralis Schrad.", grassType: "Năn lác", specificSeed: "", land: "Đất mặt ven biển" },
  { vnName: "Lác", sciName: "Scirpus mucronatus L.", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Điềng điễng, điên điển", sciName: "Sesbania sesban (L.) Merr.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ đuôi chồn", sciName: "Setaria geniculata (Lamk.) Beauv.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Đuôi chồn lá tre", sciName: "Setaria palmifolia (Koenig) Stapf", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ sâu róm", sciName: "Setaria viridis (L.) Beauv.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ chân nhện", sciName: "Digitaria radicosa (Presl) Miq.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ lông sương, mật rìa", sciName: "Ischaemum ciliare Retz.", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ mía", sciName: "Rottboellia cochinchinensis (Lour.) Clayton", grassType: "Hòa thảo", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cỏ xà bông, cỏ phổng", sciName: "Sphenoclea zeylanica Gaertn.", grassType: "Lá rộng", specificSeed: "", land: "Lúa, hồ ao mương" },
  { vnName: "Cóc mẳn, lưỡi rắn", sciName: "Hedyotis corymbosa (L.) Lamk.", grassType: "Lá rộng", specificSeed: "", land: "Cây trồng cạn" },
  { vnName: "Cói bông lợp", sciName: "Cyperus imbricatus Retz.", grassType: "Năn lác", specificSeed: "", land: "Lúa, hồ ao mương" },
];

// Utility: compute similarity (Levenshtein-based, normalized)
function stringSimilarity(a, b) {
  if (!a || !b) return 0;
  a = a.toLowerCase();
  b = b.toLowerCase();

  const dp = Array.from({ length: a.length + 1 }, () => []);
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      if (a[i - 1] === b[j - 1]) dp[i][j] = dp[i - 1][j - 1];
      else dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  const distance = dp[a.length][b.length];
  const maxLen = Math.max(a.length, b.length);
  return 1 - distance / maxLen; // similarity score 0..1
}

function App() {
  const [tab, setTab] = useState("task");
  const [list, setList] = useState(initialList);
  const [input, setInput] = useState("");
  const [results, setResults] = useState([]);

  const handleCheck = () => {
    const rows = input.trim().split("\n").map(r => r.split(/\t| {2,}/));
    const res = rows.map(([vnName, sciInput]) => {
      const vnTrim = vnName.trim();
      let found = list.find(item => item.vnName === vnTrim);

      let suggestion = "";
      if (!found) {
        // find the closest Vietnamese name
        let bestMatch = "";
        let bestScore = 0;
        list.forEach(item => {
          const score = stringSimilarity(vnTrim, item.vnName);
          if (score > bestScore) {
            bestScore = score;
            bestMatch = item.vnName;
          }
        });
        if (bestScore > 0.6) suggestion = bestMatch; // threshold
      }

      if (found) {
        return {
          grassType: found.grassType,
          vnName: vnTrim,
          sciName: found.sciName,
          land: found.land,
          compare: sciInput.trim() === found.sciName ? "✅ Match" : `❌ Different (got: ${sciInput})`,
          suggestion: ""
        };
      } else if (suggestion != "") {
        found = list.find(item => item.vnName === suggestion);
        return {
          grassType: found.grassType,
          vnName: vnTrim,
          sciName: found.sciName,
          land: found.land,
          compare: sciInput.trim() === found.sciName ? "✅ Match" : `❌ Different (got: ${sciInput})`,
          suggestion
        };
      } else {
        return {
          grassType: "-",
          vnName: vnTrim,
          sciName: "-",
          land: "-",
          compare: "-",
          suggestion
        };
      }
    });
    setResults(res);
  };

  const handleAdd = (item) => setList([...list, item]);

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-md rounded-lg p-6">
      {/* Tabs */}
      <div className="flex space-x-4 mb-4">
        <button onClick={() => setTab("task")}
          className={`px-4 py-2 rounded ${tab==="task" ? "bg-blue-500 text-white" : "bg-gray-200"}`}>
          Task
        </button>
        <button onClick={() => setTab("config")}
          className={`px-4 py-2 rounded ${tab==="config" ? "bg-blue-500 text-white" : "bg-gray-200"}`}>
          Config
        </button>
      </div>

      {/* Task tab */}
      {tab === "task" && (
        <div>
          <textarea
            placeholder="Paste 2 columns (VN name, Sci name)..."
            value={input}
            onChange={e => setInput(e.target.value)}
            className="w-full border rounded p-2 mb-4"
            rows={6}
          ></textarea>
          
          <button onClick={handleCheck} className="bg-green-500 text-white px-4 py-2 rounded">
            Check
          </button>

          {results.length > 0 && (
            <table className="mt-4 w-full border border-collapse text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-2 py-1">Nhóm cỏ</th>
                  <th className="border px-2 py-1">Tên Việt Nam</th>
                  <th className="border px-2 py-1">Tên khoa học</th>
                  <th className="border px-2 py-1">Loại đất</th>
                  <th className="border px-2 py-1">Cây trồng lưu ý</th>
                  <th className="border px-2 py-1">Kết quả so sánh</th>
                  <th className="border px-2 py-1">Bạn muốn?</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r, idx) => (
                  <tr key={idx}>
                    <td className="border px-2 py-1">{r.grassType}</td>
                    <td className="border px-2 py-1">{r.vnName}</td>
                    <td className="border px-2 py-1">{r.sciName}</td>
                    <td className="border px-2 py-1">{r.land}</td>
                    <td className="border px-2 py-1">{r.specificSeed}</td>
                    <td className="border px-2 py-1">{r.compare}</td>
                    <td className="border px-2 py-1 text-blue-600">{r.suggestion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Config tab */}
      {tab === "config" && (
        <ConfigTab onAdd={handleAdd} />
      )}
    </div>
  );
}

function ConfigTab({ onAdd }) {
  const [form, setForm] = useState({ vnName: "", sciName: "", grassType: "", specificSeed: "", land: "" });

  const handleSubmit = () => {
    if (!form.vnName || !form.sciName) return alert("Please fill required fields");
    onAdd(form);
    setForm({ vnName: "", sciName: "", grassType: "", specificSeed: "", land: "" });
  };

  return (
    <div className="space-y-2">
      {["vnName","sciName","grassType","specificSeed","land"].map(f => (
        <input key={f}
          placeholder={f}
          value={form[f]}
          onChange={e => setForm({...form,[f]:e.target.value})}
          className="border p-2 w-full rounded"
        />
      ))}
      <button onClick={handleSubmit} className="bg-blue-500 text-white px-4 py-2 rounded">Add</button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
