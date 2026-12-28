const districts=[
["Trạm Khởi Nghiệp","Ôn tập và bổ sung","🏕️","#bce4ff",1,8,"Chuẩn bị vật tư để khởi tạo thành phố."],
["Nông Trại Thông Minh","Bảng nhân, bảng chia","🌾","#d8efb3",9,15,"Trồng cây, chia đều nông sản cho cư dân."],
["Xưởng Kiến Trúc","Hình phẳng, hình khối","🏗️","#c6dafa",16,22,"Thiết kế và lắp ghép công trình."],
["Kho Hàng Yêu Thương","Nhân, chia trong phạm vi 100","📦","#ffe0a6",23,29,"Phân phối nhu yếu phẩm công bằng."],
["Trung Tâm Khoa Học","Các đơn vị đo","🔬","#c8e4f9",30,35,"Cân, đo, đong để chăm sóc thành phố."],
["Nhà Máy Tương Lai","Nhân, chia trong phạm vi 1 000","🏭","#d9d5f7",36,40,"Vận hành dây chuyền sản xuất xanh."],
["Cầu Kết Nối Tri Thức","Ôn tập học kì I","🌉","#b5e5f6",41,44,"Kết nối mọi công trình."],
["Khu Dân Cư Thông Minh","Các số đến 10 000","🏘️","#d5eebf",45,49,"Quản lí địa chỉ và dân số."],
["Công Viên Xanh","Chu vi, diện tích","🌳","#bfe8bd",50,53,"Thiết kế sân chơi và vườn hoa."],
["Trung Tâm Logistics","Bốn phép tính trong phạm vi 10 000","🚚","#d2e6fa",54,58,"Chuyển hàng tới các khu phố."],
["Đại Đô Thị 2030","Các số đến 100 000","🏙️","#d4e0fd",59,62,"Quy hoạch thành phố lớn hơn."],
["Ngân Hàng Hy Vọng","Cộng, trừ trong phạm vi 100 000","🏦","#ffdf9c",63,65,"Quản lí quỹ xây dựng cộng đồng."],
["Trung Tâm Thương Mại","Đồng hồ, tháng – năm, tiền Việt Nam","🛒","#ffe5ba",66,69,"Lập lịch và mua sắm thông minh."],
["Cảng Quốc Tế","Nhân, chia trong phạm vi 100 000","🚢","#b6e9f3",70,72,"Vận chuyển hàng hóa vì cộng đồng."],
["Trung Tâm Dữ Liệu","Thống kê, xác suất","📊","#d3d6fb",73,75,"Khảo sát và đưa ra quyết định."],
["Quảng Trường Tương Lai","Ôn tập cuối năm","🏆","#ffe0a7",76,81,"Hoàn thành thành phố mơ ước."]
];
// Each entry: knowledge title, interactive question families for the three mission steps.
const lessonData=[
["Ôn tập các số đến 1 000","place3,compare3,order3"],["Ôn tập phép cộng, phép trừ trong phạm vi 1 000","add3,sub3,add3"],["Tìm thành phần trong phép cộng, phép trừ","missingAdd,missingSub,missingSub"],["Ôn tập bảng nhân 2; 5, bảng chia 2; 5","farm2,divide5,farm5"],["Bảng nhân 3, bảng chia 3","farm3,divide3,farm3"],["Bảng nhân 4, bảng chia 4","farm4,divide4,farm4"],["Ôn tập hình học và đo lường","shape,lengthOld,clock"],["Luyện tập chung","place3,add3,farm5"],
["Bảng nhân 6, bảng chia 6","farm6,divide6,farm6"],["Bảng nhân 7, bảng chia 7","farm7,divide7,farm7"],["Bảng nhân 8, bảng chia 8","farm8,divide8,farm8"],["Bảng nhân 9, bảng chia 9","farm9,divide9,farm9"],["Tìm thành phần trong phép nhân, phép chia","missingMul,missingDiv,missingDiv"],["Một phần mấy","fraction,fraction,part"],["Luyện tập chung","farm6,part,missingMul"],
["Điểm ở giữa, trung điểm của đoạn thẳng","between,midpoint,midpoint"],["Hình tròn. Tâm, bán kính, đường kính","circle,circle,circle"],["Góc, góc vuông, góc không vuông","angle,angle,angle"],["Hình tam giác, hình tứ giác. Hình chữ nhật, hình vuông","shape,shape,shape"],["Thực hành vẽ hình và trang trí","draw,draw,circleDraw"],["Khối lập phương, khối hộp chữ nhật","block,block,block"],["Luyện tập chung","midpoint,angle,block"],
["Nhân số có hai chữ số với số có một chữ số","mul2,mul2,mul2"],["Gấp một số lên một số lần","timesUp,timesUp,timesUp"],["Phép chia hết, phép chia có dư","remainder,remainder,remainder"],["Chia số có hai chữ số cho số có một chữ số","div2,div2,remainder2"],["Giảm một số đi một số lần","timesDown,timesDown,timesDown"],["Bài toán giải bằng hai bước tính","twoStep,twoStep,twoStep"],["Luyện tập chung","mul2,remainder,twoStep"],
["Mi-li-mét","mm,mm,mm"],["Gam","weight,weight,weight"],["Mi-li-lít","water,water,water"],["Nhiệt độ. Đơn vị đo nhiệt độ","temp,temp,temp"],["Thực hành và trải nghiệm với các đơn vị đo","mm,weight,water"],["Luyện tập chung","water,temp,mm"],["Nhân số có ba chữ số với số có một chữ số","mul3,mul3,mul3"],["Chia số có ba chữ số cho số có một chữ số","div3,div3,remainder3"],["Biểu thức số. Tính giá trị của biểu thức số","expr,expr,expr"],["So sánh số lớn gấp mấy lần số bé","ratio,ratio,ratio"],["Luyện tập chung","mul3,div3,expr"],
["Ôn tập phép nhân, phép chia trong phạm vi 100, 1 000","mul2,div3,remainder"],["Ôn tập biểu thức số","expr,expr,expr"],["Ôn tập hình học và đo lường","circle,weight,temp"],["Ôn tập chung","twoStep,expr,water"],
["Các số có bốn chữ số. Số 10 000","place4,place4,order4"],["So sánh các số trong phạm vi 10 000","compare4,order4,compare4"],["Làm quen với chữ số La Mã","roman,roman,roman"],["Làm tròn số đến hàng chục, hàng trăm","round10,round100,round100"],["Luyện tập chung","place4,roman,round100"],
["Chu vi hình tam giác, hình tứ giác, hình chữ nhật, hình vuông","polygonPerim,gardenP,gardenP"],["Diện tích của một hình. Xăng-ti-mét vuông","areaCount,areaCount,areaCount"],["Diện tích hình chữ nhật, diện tích hình vuông","gardenA,gardenA,gardenA"],["Luyện tập chung","gardenP,gardenA,gardenMax"],
["Phép cộng trong phạm vi 10 000","add4,add4,add4"],["Phép trừ trong phạm vi 10 000","sub4,sub4,sub4"],["Nhân số có bốn chữ số với số có một chữ số","mul4,mul4,mul4"],["Chia số có bốn chữ số cho số có một chữ số","div4,div4,remainder4"],["Luyện tập chung","add4,sub4,mul4"],
["Các số có năm chữ số. Số 100 000","place5,place5,order5"],["So sánh các số trong phạm vi 100 000","compare5,order5,compare5"],["Làm tròn số đến hàng nghìn, hàng chục nghìn","round1000,round10000,round1000"],["Luyện tập chung","place5,compare5,round10000"],
["Phép cộng trong phạm vi 100 000","add5,add5,add5"],["Phép trừ trong phạm vi 100 000","sub5,sub5,sub5"],["Luyện tập chung","add5,sub5,add5"],
["Xem đồng hồ. Tháng – năm","clock,calendar,clock"],["Thực hành xem đồng hồ, xem lịch","clock,calendarDate,calendar"],["Tiền Việt Nam","shop,money,shop"],["Luyện tập chung","clock,money,calendar"],
["Nhân số có năm chữ số với số có một chữ số","mul5,mul5,mul5"],["Chia số có năm chữ số cho số có một chữ số","div5,div5,remainder5"],["Luyện tập chung","mul5,div5,ratio"],
["Thu thập, phân loại, ghi chép số liệu. Bảng số liệu","countData,tableData,tableData"],["Khả năng xảy ra của một sự kiện","chance,chance,chance"],["Thực hành thu thập, phân loại, ghi chép và đọc bảng số liệu","countData,countData,tableData"],
["Ôn tập các số trong phạm vi 10 000, 100 000","place4,compare5,round1000"],["Ôn tập cộng, trừ trong phạm vi 100 000","add5,sub5,add5"],["Ôn tập nhân, chia trong phạm vi 100 000","mul5,div5,mul4"],["Ôn tập hình học và đo lường","gardenP,gardenA,water"],["Ôn tập bảng số liệu, khả năng xảy ra của một sự kiện","tableData,countData,chance"],["Ôn tập chung","twoStep,gardenMax,shop"]
];
const lessons=lessonData.map(([title,types],i)=>({id:i+1,title,types:types.split(","),district:districts.findIndex(d=>i+1>=d[4]&&i+1<=d[5])}));
