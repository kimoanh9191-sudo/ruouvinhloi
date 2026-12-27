/* Kho nội dung giới thiệu sản phẩm – Rượu Vĩnh Lợi.
   VL_CONTENT.build(p, helpers) ghép: Về sản phẩm · Câu chuyện thương hiệu · Vùng/nguồn gốc · Hương vị · Thưởng thức & món ăn ·
   Phiên bản & quà tặng · Bảo quản. Dùng chung cho trang web (index.html) và trang tĩnh SEO (tools/seo.js). */
(function(){
var BRANDS = {
  "Ballantine's": "Ballantine's bắt đầu từ cửa hàng tạp hoá và rượu của George Ballantine tại Edinburgh năm 1827. Đến năm 1910, dòng Finest ra đời và trở thành một trong những blended Scotch được ưa chuộng nhất thế giới. Hương vị Ballantine's được xây dựng quanh hai single malt Miltonduff và Glenburgie vùng Speyside, pha trộn cùng hàng chục loại malt và grain whisky khác để giữ phong cách mềm, ngọt và cân bằng đặc trưng.",
  "Chivas Regal": "Chivas Regal có nguồn gốc từ một cửa hàng thực phẩm cao cấp ở Aberdeen, Scotland, nơi anh em nhà Chivas bắt đầu pha trộn whisky cho giới thượng lưu từ thế kỷ 19. Trái tim của mọi chai Chivas là single malt Strathisla – nhà chưng cất lâu đời nhất còn hoạt động ở vùng Speyside (1786). Ngày nay Chivas Regal là biểu tượng của blended Scotch cao cấp, nổi tiếng với phong cách mượt mà, giàu hương mật ong và trái cây chín.",
  "Royal Salute": "Royal Salute được Chivas Brothers tạo ra năm 1953 để tôn vinh lễ đăng quang của Nữ hoàng Elizabeth II. Tên gọi lấy cảm hứng từ loạt 21 phát súng chào mừng của Hoàng gia Anh, vì vậy mọi chai Royal Salute đều được pha trộn từ whisky ủ tối thiểu 21 năm. Rượu được đựng trong bình sứ thủ công nhiều màu sắc – vừa là chai rượu, vừa là vật phẩm trưng bày sang trọng.",
  "Johnnie Walker": "Câu chuyện Johnnie Walker bắt đầu năm 1820 khi John Walker mở cửa hàng tạp hoá tại Kilmarnock, Scotland và tự pha trộn whisky cho khách. Con trai ông, Alexander Walker, tạo nên chai vuông và nhãn dán nghiêng 24 độ đặc trưng. Biểu tượng \"người đàn ông sải bước\" xuất hiện từ năm 1908. Ngày nay Johnnie Walker là thương hiệu Scotch whisky bán chạy nhất thế giới với hệ màu nhãn quen thuộc: Red, Black, Gold, Blue.",
  "The Balvenie": "The Balvenie được William Grant xây dựng năm 1892 tại Dufftown, ngay cạnh Glenfiddich. Đây là một trong số rất ít nhà chưng cất Scotland còn tự trồng một phần lúa mạch, tự ủ mạch nha trên sàn (floor malting) và duy trì đội thợ đồng, thợ đóng thùng riêng. Bậc thầy David Stewart của Balvenie được xem là người tiên phong kỹ thuật hoàn thiện rượu trong thùng thứ hai (cask finishing) với dòng DoubleWood.",
  "Glenfiddich": "Glenfiddich do William Grant cùng các con tự tay xây dựng tại Dufftown năm 1886–1887; giọt rượu đầu tiên chảy ra vào đúng ngày Giáng sinh 1887. Tên gọi trong tiếng Gaelic nghĩa là \"thung lũng của loài nai\" – lý do biểu tượng con nai xuất hiện trên mọi chai. Glenfiddich vẫn thuộc sở hữu của gia đình Grant và là một trong những single malt được bán nhiều nhất thế giới, cùng chai tam giác dễ nhận biết.",
  "The Glenlivet": "Năm 1824, George Smith trở thành người đầu tiên được cấp phép chưng cất hợp pháp tại vùng Glenlivet, khi phần lớn whisky vùng cao Scotland còn được nấu lậu. Phong cách của The Glenlivet – tươi sáng, hương hoa và trái cây nhiệt đới – trở thành chuẩn mực cho whisky vùng Speyside, đến mức nhiều nhà chưng cất khác từng gắn chữ \"Glenlivet\" vào tên mình.",
  "Aberlour": "Aberlour được James Fleming thành lập năm 1879 tại làng Aberlour vùng Speyside, nơi có nguồn nước suối St Drostan nổi tiếng. Nhà chưng cất này được yêu thích nhờ phong cách ủ thùng sherry đậm đà, nhiều trái cây khô, gia vị và sô-cô-la.",
  "The Macallan": "The Macallan được Alexander Reid thành lập năm 1824 trên điền trang Easter Elchies bên bờ sông Spey. Thương hiệu nổi tiếng với \"sáu trụ cột\": điền trang tinh thần, những nồi chưng cất \"nhỏ một cách kỳ lạ\", phần rượu tinh tuý được chọn lọc, thùng gỗ sồi tẩm sherry đặc biệt từ Tây Ban Nha, màu sắc tự nhiên và hương vị đỉnh cao. Năm 2018, The Macallan khánh thành nhà chưng cất mới với kiến trúc mái cỏ ấn tượng, trở thành biểu tượng của single malt xa xỉ.",
  "Mortlach": "Mortlach là nhà chưng cất hợp pháp đầu tiên tại Dufftown (1823). Hệ thống chưng cất \"2,81 lần\" độc nhất – một phần rượu được chưng cất lần thứ ba – cho ra whisky đậm, béo và giàu vị thịt, khiến Mortlach được mệnh danh là \"Quái thú của Dufftown\". Trong nhiều năm, Mortlach là thành phần quý giá của các blended whisky danh tiếng trước khi được đóng chai single malt.",
  "The Singleton": "The Singleton là dòng single malt của Diageo được làm từ các nhà chưng cất Dufftown, Glen Ord và Glendullan. Mục tiêu của The Singleton là mang đến single malt mượt mà, dễ uống, nhiều hương trái cây và hạt rang – rất phù hợp cho người mới bắt đầu thưởng thức whisky mạch nha.",
  "Lagavulin": "Lagavulin nằm bên một vịnh nhỏ ở bờ nam đảo Islay, chính thức hoạt động từ năm 1816. Quá trình chưng cất chậm trong những nồi đồng hình quả lê cùng mạch nha sấy than bùn tạo nên phong cách khói đậm, i-ốt và vị ngọt sâu. Lagavulin được giới mộ điệu xem là một trong những whisky Islay kinh điển nhất.",
  "Talisker": "Talisker được anh em nhà MacAskill xây dựng năm 1830 tại Carbost, bên bờ hồ Loch Harport trên đảo Skye – nhà chưng cất lâu đời nhất của hòn đảo. Khí hậu biển khắc nghiệt và mạch nha sấy than bùn cho Talisker phong cách \"sinh ra từ biển\": khói, muối biển và vị tiêu cay nồng.",
  "Bowmore": "Bowmore (1779) là nhà chưng cất lâu đời nhất trên đảo Islay và là một trong số ít còn tự ủ mạch nha trên sàn. Kho ủ số 1 của Bowmore nằm sát mép biển, dưới mực nước biển, góp phần tạo nên phong cách cân bằng giữa khói than bùn, mật ong và trái cây nhiệt đới.",
  "Highland Park": "Highland Park được thành lập năm 1798 tại Kirkwall trên quần đảo Orkney, cực bắc Scotland. Nhà chưng cất tự ủ một phần mạch nha trên sàn và sấy bằng than bùn Orkney – loại than giàu thạch thảo, cho khói thơm và ngọt hơn khói Islay. Highland Park tự hào với di sản Viking của quần đảo.",
  "Monkey Shoulder": "Monkey Shoulder ra đời năm 2005 bởi William Grant & Sons, là blended malt pha trộn từ các single malt vùng Speyside. Cái tên gợi nhớ chứng đau vai của những người thợ phải liên tục đảo mạch nha bằng xẻng trong xưởng ủ. Với vị ngọt mượt và giá dễ tiếp cận, Monkey Shoulder là lựa chọn yêu thích của giới bartender.",
  "Hibiki": "Hibiki (\"cộng hưởng\") được Suntory giới thiệu năm 1989, nhân kỷ niệm 90 năm thành lập công ty. Rượu pha trộn malt từ Yamazaki, Hakushu và grain whisky Chita, trong đó có phần ủ thùng gỗ sồi Nhật Mizunara quý hiếm. Chai 24 mặt tượng trưng cho 24 tiết khí trong năm theo lịch truyền thống, thể hiện triết lý hài hoà của người Nhật.",
  "Yamazaki": "Yamazaki là nhà chưng cất malt whisky đầu tiên của Nhật Bản, được Shinjiro Torii – nhà sáng lập Suntory – xây dựng năm 1923 tại vùng ngoại ô Kyoto, nơi có nguồn nước tinh khiết nổi tiếng. Các phiên bản có tuổi như Yamazaki 18 là những chai whisky Nhật được săn đón và sưu tầm nhiều nhất thế giới.",
  "Suntory": "Suntory là cái nôi của whisky Nhật Bản, khởi nguồn từ nhà chưng cất Yamazaki (1923) của Shinjiro Torii. Các dòng whisky Suntory hướng tới sự thanh tao, cân bằng, rất hợp pha highball – cách uống whisky phổ biến nhất tại Nhật.",
  "Nikka": "Nikka được Masataka Taketsuru – người Nhật đầu tiên sang Scotland học làm whisky – thành lập năm 1934 với nhà chưng cất Yoichi ở Hokkaido. Ông được xem là \"cha đẻ của whisky Nhật\", cùng với Shinjiro Torii của Suntory. Nikka nổi tiếng với phong cách đậm đà và những thiết kế chai độc đáo.",
  "Jack Daniel's": "Jack Daniel's ra đời tại Lynchburg, bang Tennessee (Mỹ). Điểm khác biệt quan trọng là quy trình Lincoln County: rượu mới được lọc chậm qua lớp than gỗ phong dày trước khi ủ trong thùng sồi mới đốt cháy, cho vị mềm, ngọt caramel đặc trưng. Đây là Tennessee whiskey bán chạy nhất thế giới.",
  "Jim Beam": "Jim Beam gắn liền với gia đình Beam đã làm bourbon ở Kentucky qua nhiều thế hệ, từ cuối thế kỷ 18. Bourbon phải làm từ tối thiểu 51% ngô và ủ trong thùng gỗ sồi mới đốt cháy – lý do Jim Beam có vị vani, caramel ngọt ngào, rất hợp pha cocktail và highball.",
  "Jameson": "Jameson được John Jameson thành lập năm 1780 tại phố Bow, Dublin. Rượu được chưng cất ba lần cho độ mượt đặc trưng của Irish whiskey, hiện được sản xuất tại nhà chưng cất Midleton. Jameson là thương hiệu Irish whiskey bán chạy nhất thế giới.",
  "Hennessy": "Hennessy được thành lập năm 1765 tại vùng Cognac (Pháp) bởi Richard Hennessy, một sĩ quan gốc Ireland. Năm 1870, Maurice Hennessy tạo ra chai Cognac XO đầu tiên trên thế giới. Qua tám thế hệ bậc thầy pha trộn của gia đình Fillioux, Hennessy trở thành nhà Cognac lớn nhất thế giới và thuộc tập đoàn LVMH.",
  "Absolut": "Absolut được sản xuất tại làng Åhus, miền nam Thụy Điển, từ lúa mì mùa đông và nước giếng sâu tại chỗ. Thương hiệu kế thừa công thức \"Absolut rent brännvin\" (rượu tuyệt đối tinh khiết) của Lars Olsson Smith từ năm 1879 và nổi tiếng toàn cầu với chai thuỷ tinh lấy cảm hứng từ lọ thuốc cổ.",
  "Smirnoff": "Smirnoff khởi nguồn từ xưởng vodka của Pyotr Smirnov ở Moscow thế kỷ 19, sau đó phát triển thành thương hiệu vodka bán chạy nhất thế giới. Smirnoff No.21 được lọc qua than hoạt tính nhiều lần cho vị sạch, êm.",
  "Putinka": "Putinka là thương hiệu vodka Nga phổ thông ra mắt đầu những năm 2000, nhanh chóng trở thành một trong những vodka bán chạy tại Nga nhờ vị sạch, êm và giá dễ tiếp cận.",
  "Bacardi": "Bacardi được Facundo Bacardí Massó thành lập năm 1862 tại Santiago de Cuba. Biểu tượng con dơi lấy cảm hứng từ đàn dơi sống trên xà nhà xưởng đầu tiên. Rum trắng Bacardi Carta Blanca được ủ trong thùng sồi rồi lọc qua than, nhẹ và thơm – nền tảng của các cocktail Mojito, Daiquiri, Cuba Libre.",
  "Bombay Sapphire": "Bombay Sapphire ra mắt năm 1987 với chai thuỷ tinh xanh sapphire đặc trưng. Rượu được làm theo phương pháp \"vapour infusion\": hơi rượu đi qua giỏ chứa 10 loại thảo mộc từ khắp thế giới, giúp giữ lại hương thơm tươi sáng. Nhà chưng cất Laverstoke Mill ở Anh hiện là nơi sản xuất.",
  "Cointreau": "Cointreau ra đời tại Angers (Pháp) bởi anh em nhà Cointreau giữa thế kỷ 19. Công thức kết hợp vỏ cam ngọt và cam đắng tạo nên rượu mùi trong suốt, thơm cam tươi – thành phần không thể thiếu của Margarita, Cosmopolitan, Sidecar.",
  "Jägermeister": "Jägermeister (\"bậc thầy săn bắn\") được Curt Mast tạo ra ở Wolfenbüttel, Đức vào giữa thập niên 1930. Công thức bí mật gồm 56 loại thảo mộc, rễ cây, hoa quả và gia vị, ủ trong thùng gỗ sồi. Biểu tượng con nai mang thập tự gợi nhắc truyền thuyết thánh Hubertus – vị thánh bảo hộ thợ săn.",
  "Kahlúa": "Kahlúa ra đời năm 1936 tại Veracruz, Mexico – rượu mùi cà phê làm từ hạt Arabica, rum và đường mía. Đây là thành phần kinh điển của White Russian, Espresso Martini và B-52.",
  "Malibu": "Malibu được tạo ra tại Barbados vùng Caribe, kết hợp rum với hương dừa tự nhiên. Chai trắng với hình cây dừa và hoàng hôn là biểu tượng của những bữa tiệc nhiệt đới và cocktail Piña Colada.",
  "Baileys": "Baileys ra mắt năm 1974 tại Ireland và là rượu kem (cream liqueur) đầu tiên trên thế giới, kết hợp Irish whiskey, kem sữa tươi từ trang trại Ireland và hương ca cao, vani. Baileys hiện có mặt tại hơn 180 quốc gia.",
  "Sheridan's": "Sheridan's là rượu mùi Ireland với chai hai ngăn độc đáo: một bên là rượu cà phê – sô-cô-la sẫm màu, bên kia là kem vani trắng. Khi rót, hai phần chảy ra cùng lúc theo tỉ lệ hai phần đen một phần trắng, tạo lớp kem bồng bềnh trên mặt ly.",
  "Choya": "Choya là thương hiệu rượu mơ (umeshu) hàng đầu Nhật Bản, có trụ sở tại Osaka. Rượu được ngâm từ quả mơ ume xanh chín tới, không thêm hương liệu hay phẩm màu, cho vị chua ngọt hài hoà và hương thơm tự nhiên.",
  "Château d'Armailhac": "Château d'Armailhac là Grand Cru Classé hạng 5 vùng Pauillac theo bảng xếp hạng năm 1855, thuộc sở hữu của gia tộc Baron Philippe de Rothschild – cùng chủ với Château Mouton Rothschild. Vườn nho nằm sát Mouton, trồng chủ yếu Cabernet Sauvignon và Merlot.",
  "Château Croizet-Bages": "Château Croizet-Bages là Grand Cru Classé hạng 5 vùng Pauillac (xếp hạng 1855), vườn nho nằm trên cao nguyên Bages giàu sỏi. Vang có cấu trúc chắc, Cabernet Sauvignon chủ đạo và tiềm năng ủ lâu năm.",
  "Château d'Issan": "Château d'Issan là Grand Cru Classé hạng 3 vùng Margaux, nổi tiếng với lâu đài thế kỷ 17 có hào nước bao quanh. Theo giai thoại, vang của vùng đất này từng được phục vụ trong lễ cưới của Eleanor xứ Aquitaine và Henry Plantagenet thế kỷ 12. Vang d'Issan đại diện cho phong cách thanh lịch, hương hoa của Margaux.",
  "Château Malescot St-Exupéry": "Château Malescot St-Exupéry là Grand Cru Classé hạng 3 vùng Margaux. Vang có phong cách đậm đà, quyến rũ hơn mặt bằng chung của Margaux, nhiều trái cây chín và gia vị, được đánh giá cao trong những năm gần đây.",
  "Château Marquis d'Alesme": "Château Marquis d'Alesme là Grand Cru Classé hạng 3 vùng Margaux, được gia đình Perrodo đầu tư phục hưng từ năm 2006 với nhà làm vang và khu vườn mới. Nhãn chai thiết kế tinh xảo, vang mềm mại và thanh lịch.",
  "Château Olivier": "Château Olivier là một trong những lâu đài cổ nhất vùng Bordeaux, thuộc Pessac-Léognan và được xếp hạng Cru Classé de Graves cho cả vang đỏ và vang trắng. Lâu đài thời trung cổ có hào nước nằm giữa khu rừng và vườn nho bao quanh.",
  "Santa Ema": "Santa Ema là nhà vang gia đình tại Chile, được thành lập bởi gia đình Pavone gốc Ý. Dòng Amplus tập trung vào những vườn nho được chọn lọc, cho vang đậm đà, chín mọng thể hiện rõ thổ nhưỡng Chile.",
  "Undurraga": "Undurraga là một trong những nhà vang lâu đời nhất Chile, thành lập năm 1885 bởi Francisco Undurraga tại thung lũng Maipo. Dòng Sibaris mang đến những chai vang chất lượng ổn định, giá hợp lý, đại diện cho phong cách vang Chile hiện đại.",
  "Tenuta Rapitalà": "Tenuta Rapitalà là điền trang vang tại miền tây Sicily (Ý), nằm trên những ngọn đồi gần Alcamo. Khí hậu Địa Trung Hải nắng ấm cùng gió biển giúp nho chín đều mà vẫn giữ độ tươi, đặc biệt phù hợp với Chardonnay.",
  "Velenosi": "Velenosi là nhà vang gia đình vùng Marche, miền trung nước Ý, thành lập năm 1984 gần Ascoli Piceno. Roggio del Filare là dòng vang biểu tượng của nhà, nhiều lần nhận giải thưởng cao từ các tạp chí vang Ý.",
  "Rocca": "Rocca là dòng vang Ý từ vùng Puglia, miền nam nước Ý, tập trung vào giống nho Primitivo và Negroamaro. Chai nặng, nhãn mạ vàng sang trọng cùng vị mọng ngọt, đậm đà giúp Rocca trở thành một trong những chai vang Ý bán chạy nhất tại Vĩnh Lợi.",
  "Feudo Monaci": "Feudo Monaci là thương hiệu vang của bán đảo Salento, vùng Puglia – nơi nắng Địa Trung Hải và gió từ hai bờ biển cho nho chín đều, ngọt trái cây. Dòng vang đỏ tập trung vào Primitivo và Negroamaro, vang trắng tươi mát, dễ uống.",
  "Cremaschi Furlotti": "Cremaschi Furlotti là nhà vang gia đình gốc Ý tại thung lũng Maule, Chile. Khí hậu mát của vùng Maule giúp vang trắng giữ độ tươi và hương trái cây nhiệt đới, vang đỏ đậm đà mà cân bằng.",
  "Pitars": "Pitars là nhà vang gia đình tại vùng Friuli, đông bắc nước Ý, nổi tiếng với Prosecco và các dòng vang nổ tươi mát, bọt mịn, hương táo xanh và hoa trắng đặc trưng.",
  "Wyndham Estate": "Wyndham Estate là một trong những nhà vang lâu đời nhất nước Úc, khởi đầu từ năm 1828 tại thung lũng Hunter. Dòng Bin 555 Shiraz là chai vang Úc quen thuộc, mọng nước và dễ uống.",
  "Jacob's Creek": "Jacob's Creek ra đời tại thung lũng Barossa, Nam Úc, nơi Johann Gramp trồng những gốc nho đầu tiên bên dòng suối Jacob's Creek năm 1847. Ngày nay đây là một trong những thương hiệu vang Úc phổ biến nhất thế giới.",
};
var SUBS = {
  "Blended Scotch": {about:"Blended Scotch là whisky pha trộn giữa malt whisky (100% lúa mạch, chưng cất nồi đồng) và grain whisky (chưng cất liên tục từ ngũ cốc). Nhờ đó rượu mềm, cân bằng và dễ uống hơn single malt, rất phù hợp cho tiệc tùng và biếu tặng.", pair:"Hợp với đồ nướng, sườn nướng mật ong, các món thịt kho, hạt điều rang, sô-cô-la sữa và trái cây sấy."},
  "Single Malt": {about:"Single malt là whisky làm hoàn toàn từ lúa mạch nảy mầm, chưng cất bằng nồi đồng tại một nhà chưng cất duy nhất. Mỗi chai thể hiện rõ cá tính của nơi làm ra nó – nguồn nước, hình dáng nồi chưng và loại thùng ủ.", pair:"Thưởng thức cùng sô-cô-la đen, phô mai cứng (Parmesan, Cheddar lâu năm), hạt óc chó, trái cây khô; whisky khói hợp với hải sản nướng, thịt xông khói."},
  "Blended Malt": {about:"Blended malt là whisky pha trộn chỉ từ các single malt của nhiều nhà chưng cất khác nhau, không có grain whisky – vừa giữ độ đậm của malt vừa mượt mà, dễ uống.", pair:"Hợp đồ nướng BBQ, gà rán, các loại hạt và cocktail."},
  "Whisky Nhật": {about:"Whisky Nhật Bản học kỹ thuật từ Scotland nhưng hướng tới sự thanh tao, cân bằng và tỉ mỉ. Nhiều dòng sử dụng thùng gỗ sồi Nhật Mizunara cho hương gỗ đàn hương, trầm hương độc đáo.", pair:"Rất hợp ẩm thực Nhật: sashimi, sushi, tempura, yakitori; cũng ngon cùng sô-cô-la đen và trái cây tươi."},
  "Whisky Mỹ": {about:"Whiskey Mỹ (bourbon, Tennessee whiskey) làm chủ yếu từ ngô và ủ trong thùng gỗ sồi mới đốt cháy, cho vị ngọt vani, caramel rõ nét.", pair:"Hợp thịt nướng BBQ, burger, cánh gà, bánh ngọt caramel; tuyệt vời khi pha với cola hoặc ginger ale."},
  "Whisky Ireland": {about:"Irish whiskey thường được chưng cất ba lần, cho vị mượt, nhẹ nhàng và thơm ngọt hơn nhiều whisky Scotland.", pair:"Hợp các món thịt hầm, bánh mì nướng bơ, phô mai mềm; ngon khi pha ginger ale và chanh."},
  "Cognac": {about:"Cognac là rượu mạnh chưng cất từ vang trắng, chỉ được sản xuất tại vùng Cognac (Pháp), chưng cất hai lần trong nồi đồng Charentais và ủ trong thùng sồi Pháp. Ký hiệu VS, VSOP, XO cho biết tuổi tối thiểu của rượu trong chai (2, 4, 10 năm).", pair:"Hợp sô-cô-la đen, bánh tráng miệng, gan ngỗng, thịt quay; XO có thể dùng cùng xì gà."},
  "Vodka": {about:"Vodka là rượu mạnh trung tính chưng cất từ ngũ cốc hoặc khoai tây, được lọc kỹ cho vị sạch, êm – nền tảng của rất nhiều cocktail.", pair:"Uống lạnh cùng đồ nguội, cá hồi xông khói, trứng cá; hoặc pha cocktail với nước cam, nước ép nam việt quất."},
  "Gin": {about:"Gin là rượu mạnh hương thảo mộc, bắt buộc có quả bách xù (juniper) cùng các loại vỏ cam chanh, rau mùi, rễ cây… Gin & Tonic là cách thưởng thức kinh điển.", pair:"Hợp hải sản, salad, món nhẹ; pha Gin & Tonic với lát chanh hoặc dưa leo."},
  "Rum": {about:"Rum được chưng cất từ mật mía hoặc nước mía, đặc sản của vùng Caribe. Rum trắng nhẹ, thơm, chuyên dùng pha cocktail.", pair:"Pha Mojito, Daiquiri, Cuba Libre; hợp món nướng nhiệt đới, hải sản."},
  "Tequila": {about:"Tequila được làm từ cây thùa xanh (agave) tại Mexico. Tequila cao cấp làm từ 100% agave, ủ trong thùng gỗ cho vị ngọt mượt, có thể uống thẳng như whisky.", pair:"Uống thẳng hoặc với đá; hợp ẩm thực Mexico, thịt nướng, ớt và chanh."},
  "Rượu mùi": {about:"Rượu mùi (liqueur) là rượu mạnh được tạo hương bằng trái cây, thảo mộc, cà phê… và thêm đường, nồng độ thấp hơn, vị ngọt dễ uống – dùng uống với đá hoặc pha cocktail.", pair:"Dùng cùng tráng miệng, kem, cà phê hoặc pha cocktail."},
  "Rượu thảo mộc": {about:"Rượu thảo mộc là rượu mùi pha chế từ nhiều loại thảo mộc, rễ cây và gia vị, vị ngọt đắng đặc trưng, ngon nhất khi uống thật lạnh.", pair:"Uống lạnh dạng shot trong tiệc; hợp đồ nướng, xúc xích."},
  "Rượu sữa": {about:"Rượu sữa (cream liqueur) kết hợp rượu mạnh với kem sữa, sô-cô-la, vani – ngọt ngào, béo mịn, được phái nữ đặc biệt yêu thích.", pair:"Uống với đá, rót vào cà phê, kem vani, bánh tiramisu hoặc dùng làm nguyên liệu bánh."},
  "Rượu mơ Nhật": {about:"Rượu mơ Nhật (umeshu) được ngâm từ quả mơ ume, đường và rượu nền, vị chua ngọt hài hoà, nồng độ nhẹ, dễ uống.", pair:"Uống lạnh với đá hoặc soda; hợp món Nhật, gỏi, trái cây và tráng miệng."},
  "Vang đỏ": {about:"Vang đỏ được lên men cùng vỏ nho nên có màu đỏ và vị chát (tannin) đặc trưng. Độ đậm, chát và hương thơm phụ thuộc giống nho, vùng trồng và cách ủ.", pair:"Hợp thịt bò, cừu, thịt nướng, pizza, mì Ý sốt cà chua, phô mai cứng."},
  "Vang trắng": {about:"Vang trắng được ép lấy nước trước khi lên men nên màu vàng nhạt, vị tươi mát, độ chua cao, hương trái cây và hoa trắng.", pair:"Hợp hải sản, cá, gà, salad và các món Á thanh nhẹ."},
  "Vang đỏ & trắng": {about:"Thương hiệu có cả vang đỏ và vang trắng: vang đỏ đậm đà, mọng; vang trắng tươi mát, thơm trái cây – tiện chọn cho nhiều món ăn khác nhau.", pair:"Vang đỏ hợp thịt đỏ, đồ nướng; vang trắng hợp hải sản, gà, salad."},
  "Vang bịch": {about:"Vang bịch (bag-in-box) đựng trong túi kín khí có vòi rót, rượu không tiếp xúc không khí nên giữ được tươi nhiều tuần sau khi mở – tiện lợi, tiết kiệm cho tiệc đông người và nhà hàng.", pair:"Hợp tiệc buffet, BBQ, lẩu, các món thịt nướng."},
  "Vang nổ": {about:"Vang nổ (sparkling) có bọt khí tự nhiên sinh ra trong quá trình lên men lần hai, mang lại cảm giác sảng khoái, rộn ràng – lựa chọn hàng đầu cho khai tiệc và chúc mừng.", pair:"Hợp đồ khai vị, hải sản, trái cây, bánh ngọt."},
  "Vang ngọt / nổ": {about:"Vang ngọt sủi nhẹ có nồng độ cồn thấp, vị ngọt thanh, hương trái cây và hoa – dễ uống, được phái nữ và người mới uống vang yêu thích.", pair:"Hợp tráng miệng, bánh kem, trái cây tươi, đồ ngọt."},
  "Sake": {about:"Sake là rượu gạo lên men truyền thống của Nhật Bản. Hạt gạo được đánh bóng để loại bỏ lớp ngoài, phần đánh bóng càng nhiều rượu càng thanh và thơm.", pair:"Hợp sashimi, sushi, hải sản, lẩu và các món nướng."},
  "Không cồn": {about:"Đồ uống không cồn giữ hương vị và trải nghiệm của rượu vang nhưng không chứa cồn – phù hợp cho người lái xe, phụ nữ mang thai hoặc người không uống được rượu.", pair:"Dùng lạnh cùng mọi bữa ăn gia đình và tiệc."},
  "Set quà": {about:"Set quà được đóng gói sẵn trang trọng, tiện lợi để biếu tặng dịp lễ Tết, sự kiện, cảm ơn đối tác và người thân.", pair:"Phù hợp biếu tặng; có thể kèm thiệp chúc mừng theo yêu cầu."},
};
var REGIONS = {
  speyside:"Chai rượu đến từ Speyside – thung lũng sông Spey ở đông bắc Scotland, nơi tập trung đông nhà chưng cất nhất thế giới. Nguồn nước mềm và khí hậu ôn hoà giúp whisky Speyside thường có phong cách thanh lịch, nhiều hương trái cây, mật ong, hoa; nhiều nhà còn ủ thùng sherry cho vị trái cây khô đậm đà.",
  islay:"Chai rượu đến từ đảo Islay ngoài khơi tây nam Scotland – \"thủ phủ\" của whisky khói. Mạch nha được sấy bằng than bùn của đảo, kết hợp gió biển mặn, cho whisky Islay hương khói, i-ốt, rong biển rất riêng.",
  island:"Chai rượu đến từ các đảo của Scotland (Skye, Orkney…). Khí hậu biển khắc nghiệt và than bùn địa phương cho whisky vùng đảo phong cách mạnh mẽ, có khói nhẹ và vị muối biển.",
};
var WINE_REG = [
  [/Pauillac/, "Pauillac là làng vang danh giá bậc nhất tả ngạn Bordeaux, nơi có ba trong năm Premier Grand Cru Classé (Lafite, Latour, Mouton Rothschild). Đất sỏi thoát nước tốt rất hợp Cabernet Sauvignon, cho vang cấu trúc chắc, hương lý chua đen, tuyết tùng và khả năng ủ hàng chục năm."],
  [/Margaux/, "Margaux là làng vang có nhiều lâu đài được xếp hạng nhất vùng Médoc, Bordeaux. Đất sỏi mỏng cho vang Margaux nổi tiếng thanh lịch, mềm mại với hương hoa violet và trái cây đỏ – thường được ví là \"nữ hoàng\" của Bordeaux."],
  [/Pessac/, "Pessac-Léognan nằm ở phía nam thành phố Bordeaux, thuộc vùng Graves – nơi khai sinh vang Bordeaux từ thời trung cổ. Đất sỏi pha cát cho vang đỏ thanh lịch, thoáng mùi khói và khoáng chất."],
  [/Bordeaux|Pháp/, "Pháp là cái nôi của rượu vang thế giới với hệ thống phân loại AOC nghiêm ngặt, đảm bảo nguồn gốc và chất lượng từng chai."],
  [/Puglia|Salento/, "Puglia là \"gót giày\" nước Ý, nắng nóng quanh năm và gió biển từ hai phía. Đây là quê hương của Primitivo và Negroamaro – hai giống nho cho vang đậm, mọng, ngọt trái cây chín và nồng độ cao."],
  [/Sicily/, "Sicily là hòn đảo lớn nhất Địa Trung Hải, khí hậu nắng ấm, gió biển mát, đất núi lửa giàu khoáng – cho vang tươi sáng, đậm hương trái cây."],
  [/Marche/, "Marche nằm ở miền trung nước Ý, giữa dãy Apennine và biển Adriatic. Vang đỏ Rosso Piceno của vùng kết hợp Montepulciano và Sangiovese, đậm đà mà vẫn mượt."],
  [/Ý/, "Ý là quốc gia sản xuất rượu vang lớn nhất thế giới với hàng trăm giống nho bản địa, mỗi vùng mang một phong cách riêng."],
  [/Chile/, "Chile có điều kiện trồng nho lý tưởng: nắng nhiều, đêm lạnh nhờ gió từ dãy Andes và Thái Bình Dương. Vang Chile nổi tiếng chín mọng, đậm đà và có giá trị rất tốt so với chất lượng."],
  [/Úc/, "Úc là một trong những quốc gia vang \"Tân thế giới\" hàng đầu, nổi tiếng với Shiraz đậm đà, chín mọng và phong cách dễ uống."],
  [/Nam Phi/, "Nam Phi có truyền thống làm vang hơn 350 năm, khí hậu Địa Trung Hải cho vang đậm trái cây, cân bằng."],
];
var STORE = {
  spirit:"Bảo quản chai đứng, nơi khô ráo, tránh ánh nắng trực tiếp và nhiệt độ cao. Rượu mạnh chưa mở giữ chất lượng gần như vô thời hạn; sau khi mở nên đậy kín và dùng trong vòng 1–2 năm, khi còn dưới 1/3 chai nên dùng trong vài tháng.",
  wine:"Chưa mở: để chai nằm ngang nơi mát (12–15°C), tránh ánh sáng và rung lắc. Sau khi mở: đậy nút, bảo quản tủ lạnh và dùng trong 3–5 ngày (vang nổ 1–3 ngày, vang bịch vài tuần).",
  cream:"Bảo quản nơi mát, tránh nắng. Sau khi mở nên để tủ lạnh và dùng trong khoảng 6 tháng.",
};

function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }

/* Trả về mảng mục [{h, html}] */
function sections(p, o){
  var vnd = o.vnd, region = o.region ? o.region(p) : "";
  var out = [], sub = SUBS[p.sub] || {};
  var isWine = /red|white|sparkling/.test(p.cat);
  // 1. Về sản phẩm
  var about = "<p>" + esc(p.desc) + "</p>";
  if (sub.about) about += "<p>" + esc(sub.about) + "</p>";
  var age = p.cat === "whisky" && (p.name.match(/\b(1[0-9]|2[0-9]|3[0-9])\b/) || [])[1];
  if (age) about += "<p>Con số <b>" + age + "</b> trên nhãn là tuổi của loại whisky trẻ nhất trong chai: mọi thành phần đều đã nằm trong thùng gỗ sồi ít nhất " + age + " năm. Thời gian ủ càng dài, rượu càng mượt, màu càng sậm và hương vị càng phức hợp – đồng thời lượng rượu mất đi do bay hơi (\"phần của thiên thần\") cũng nhiều hơn, khiến chai rượu quý hiếm hơn.</p>";
  out.push({h:"Về sản phẩm", html:about});
  // 2. Thương hiệu
  /* Royal Salute là dòng cao cấp của Chivas Regal (cùng nhà Chivas Brothers) */
  var bkey = /royal salute|chivas (21|24|26|30|32|38)\b/i.test(p.name) ? "Royal Salute" : p.brand;
  if (bkey && BRANDS[bkey]) out.push({h:"Câu chuyện " + (bkey === "Royal Salute" ? "Chivas Royal Salute" : bkey), html:"<p>" + esc(BRANDS[bkey]) + "</p>"});
  // 3. Vùng
  var reg = region && REGIONS[region];
  if (!reg && isWine && p.origin) { for (var i = 0; i < WINE_REG.length; i++) if (WINE_REG[i][0].test(p.origin)) { reg = WINE_REG[i][1]; break; } }
  if (reg) out.push({h:"Nguồn gốc & vùng sản xuất", html:"<p>" + esc(reg) + "</p>"});
  // 4. Hương vị
  var notes = [["Hương", p.nose], ["Vị", p.palate], ["Hậu vị", p.finish]].filter(function(r){ return r[1]; });
  if (notes.length) {
    var specs = [p.abv && ("nồng độ " + p.abv), p.vol && ("dung tích " + p.vol), p.origin && ("xuất xứ " + p.origin)].filter(Boolean).join(", ");
    out.push({h:"Hương vị chi tiết", html:"<ul>" + notes.map(function(r){ return "<li><b>" + r[0] + ":</b> " + esc(r[1]) + "</li>"; }).join("") + "</ul>" + (specs ? "<p>Thông số: " + esc(specs) + ".</p>" : "")});
  }
  // 5. Thưởng thức & món ăn
  var serve = "";
  if (p.serve) serve += "<p><b>Cách dùng:</b> " + esc(p.serve) + "</p>";
  if (sub.pair) serve += "<p><b>Kết hợp món ăn:</b> " + esc(sub.pair) + "</p>";
  if (p.cat === "whisky") serve += "<p><b>Mẹo nhỏ:</b> dùng ly miệng hẹp để giữ hương; nhấp một ngụm nhỏ, giữ trong miệng vài giây rồi mới nuốt. Thêm vài giọt nước lọc giúp \"mở\" hương rượu, còn một viên đá lớn giúp rượu dịu hơn mà không bị loãng nhanh.</p>";
  if (isWine) serve += "<p><b>Mẹo nhỏ:</b> với khí hậu Việt Nam, vang đỏ nên để tủ mát 15–20 phút trước khi mở để đạt khoảng 16–18°C; vang cao cấp nên mở trước 30–60 phút cho rượu \"thở\".</p>";
  if (serve) out.push({h:"Thưởng thức & kết hợp món ăn", html:serve});
  // 6. Phiên bản & quà tặng
  var vs = p.variants || [];
  var gift = vs.filter(function(v){ return /hộp quà|set/i.test(v.label); });
  var vh = "";
  if (vs.length > 1) vh += "<p>Vĩnh Lợi hiện có " + vs.length + " phiên bản:</p><ul>" + vs.map(function(v){ return "<li>" + esc(v.label) + ": <b>" + vnd(v.price) + "</b></li>"; }).join("") + "</ul>";
  if (gift.length || /hộp quà|set quà/i.test(p.name)) vh += "<p>Phiên bản hộp quà được thiết kế sang trọng, thích hợp biếu Tết, tặng đối tác, cảm ơn khách hàng. Vĩnh Lợi nhận gói quà, kèm thiệp và giao tận nơi theo yêu cầu.</p>";
  else if (p.cat === "whisky" || p.cat === "cognac") vh += "<p>Đây là lựa chọn quà biếu được ưa chuộng; liên hệ Vĩnh Lợi để được tư vấn túi, hộp quà đi kèm.</p>";
  vh += "<p>Sản phẩm là hàng nhập khẩu chính ngạch, giá niêm yết rõ ràng. Liên hệ Zalo để nhận báo giá số lượng lớn, giá đại lý hoặc xuất hoá đơn VAT.</p>";
  out.push({h:"Phiên bản & mua hàng", html:vh});
  // 7. Bảo quản
  out.push({h:"Bảo quản", html:"<p>" + esc(/sữa/.test(p.sub || "") ? STORE.cream : (isWine || p.sub === "Sake" || p.sub === "Không cồn" ? STORE.wine : STORE.spirit)) + "</p>"});
  return out;
}
window.VL_CONTENT = {sections:sections, brands:BRANDS, subs:SUBS, regions:REGIONS};
})();
