// if (!localStorage.getItem("phones")) {

//   const phones = [

//     // ================= APPLE =================
//     {
//       id: 1,
//       name: "iPhone 15",
//       brand: "Apple",
//       price: 25000000,
//       image: "images/iphone15.jpg",
//       description: "Điện thoại cao cấp mới nhất của Apple",
//       specs: {
//         "Màn hình": "OLED 6.1 inch",
//         "Chip": "Apple A16 Bionic",
//         "RAM": "6GB",
//         "Bộ nhớ": "128GB",
//         "Pin": "3349 mAh"
//       }
//     },
//     {
//       id: 2,
//       name: "iPhone 15 Pro Max",
//       brand: "Apple",
//       price: 33000000,
//       image: "images/iphone15pm.jpg",
//       description: "Phiên bản cao cấp nhất, hiệu năng mạnh",
//       specs: {
//         "Màn hình": "OLED 6.7 inch 120Hz",
//         "Chip": "Apple A17 Pro",
//         "RAM": "8GB",
//         "Bộ nhớ": "256GB",
//         "Pin": "4422 mAh"
//       }
//     },
//     {
//       id: 3,
//       name: "iPhone 14 Pro",
//       brand: "Apple",
//       price: 23000000,
//       image: "images/iphone14pro.jpg",
//       description: "Dynamic Island, camera 48MP",
//       specs: {
//         "Màn hình": "OLED 6.1 inch 120Hz",
//         "Chip": "Apple A16 Bionic",
//         "RAM": "6GB",
//         "Bộ nhớ": "128GB",
//         "Pin": "3200 mAh"
//       }
//     },

//     // ================= SAMSUNG =================
//     {
//       id: 4,
//       name: "Samsung Galaxy S24",
//       brand: "Samsung",
//       price: 22000000,
//       image: "images/s24.jpg",
//       description: "Flagship Android cao cấp",
//       specs: {
//         "Màn hình": "AMOLED 6.2 inch 120Hz",
//         "Chip": "Snapdragon 8 Gen 3",
//         "RAM": "8GB",
//         "Bộ nhớ": "256GB",
//         "Pin": "4000 mAh"
//       }
//     },
//     {
//       id: 5,
//       name: "Samsung Galaxy S23 FE",
//       brand: "Samsung",
//       price: 14000000,
//       image: "images/s23fe.jpg",
//       description: "Phiên bản Fan Edition",
//       specs: {
//         "Màn hình": "AMOLED 6.4 inch 120Hz",
//         "Chip": "Exynos 2200",
//         "RAM": "8GB",
//         "Bộ nhớ": "128GB",
//         "Pin": "4500 mAh"
//       }
//     },
//     {
//       id: 6,
//       name: "Samsung Galaxy A54",
//       brand: "Samsung",
//       price: 8500000,
//       image: "images/a54.jpg",
//       description: "Tầm trung pin trâu",
//       specs: {
//         "Màn hình": "AMOLED 6.4 inch 120Hz",
//         "Chip": "Exynos 1380",
//         "RAM": "8GB",
//         "Bộ nhớ": "128GB",
//         "Pin": "5000 mAh"
//       }
//     },

//     // ================= XIAOMI =================
//     {
//       id: 7,
//       name: "Xiaomi 13",
//       brand: "Xiaomi",
//       price: 15000000,
//       image: "images/xiaomi13.jpg",
//       description: "Hiệu năng mạnh, camera tốt",
//       specs: {
//         "Màn hình": "AMOLED 6.36 inch 120Hz",
//         "Chip": "Snapdragon 8 Gen 2",
//         "RAM": "8GB",
//         "Bộ nhớ": "256GB",
//         "Pin": "4500 mAh"
//       }
//     },
//     {
//       id: 8,
//       name: "Xiaomi 13T",
//       brand: "Xiaomi",
//       price: 11000000,
//       image: "images/xiaomi13t.jpg",
//       description: "Camera Leica, màn hình đẹp",
//       specs: {
//         "Màn hình": "AMOLED 6.67 inch 144Hz",
//         "Chip": "Dimensity 8200",
//         "RAM": "8GB",
//         "Bộ nhớ": "256GB",
//         "Pin": "5000 mAh"
//       }
//     },
//     {
//       id: 9,
//       name: "Redmi Note 13 Pro",
//       brand: "Xiaomi",
//       price: 7500000,
//       image: "images/redmi13pro.jpg",
//       description: "Camera 200MP nổi bật",
//       specs: {
//         "Màn hình": "AMOLED 6.67 inch 120Hz",
//         "Chip": "Snapdragon 7s Gen 2",
//         "RAM": "8GB",
//         "Bộ nhớ": "256GB",
//         "Pin": "5100 mAh"
//       }
//     },
//     {
//       id: 10,
//       name: "Redmi 12",
//       brand: "Xiaomi",
//       price: 4000000,
//       image: "images/redmi12.jpg",
//       description: "Giá rẻ cho sinh viên",
//       specs: {
//         "Màn hình": "IPS LCD 6.79 inch",
//         "Chip": "Helio G88",
//         "RAM": "4GB",
//         "Bộ nhớ": "128GB",
//         "Pin": "5000 mAh"
//       }
//     }

//   ];

//   localStorage.setItem("phones", JSON.stringify(phones));
// }
//   // ================= OPPO =================
//   {
//     id: 11;
//     name: "OPPO Reno 10";
//     brand: "OPPO",
//     price: 9000000,
//     image: "images/reno10.jpg",
//     description: "Camera chân dung đẹp",
//     specs: {
//       "Màn hình": "AMOLED 6.7 inch 120Hz",
//       "Chip": "Dimensity 7050",
//       "RAM": "8GB",
//       "Bộ nhớ": "256GB",
//       "Pin": "5000 mAh"
//     }
//   },
//   {
//     id: 12,
//     name: "OPPO A78",
//     brand: "OPPO",
//     price: 5000000,
//     image: "images/oppoa78.jpg",
//     description: "Pin trâu, sạc nhanh",
//     specs: {
//       "Màn hình": "AMOLED 6.43 inch",
//       "Chip": "Snapdragon 680",
//       "RAM": "8GB",
//       "Bộ nhớ": "128GB",
//       "Pin": "5000 mAh"
//     }
//   }

//   // ================= VIVO =================
//   {
//     id: 13,
//     name: "Vivo V29",
//     brand: "Vivo",
//     price: 10000000,
//     image: "images/vivov29.jpg",
//     description: "Selfie 50MP",
//     specs: {
//       "Màn hình": "AMOLED cong 6.78 inch",
//       "Chip": "Snapdragon 778G",
//       "RAM": "8GB",
//       "Bộ nhớ": "256GB",
//       "Pin": "4600 mAh"
//     }
//   },
//   {
//     id: 14,
//     name: "Vivo Y36",
//     brand: "Vivo",
//     price: 5500000,
//     image: "images/vivoy36.jpg",
//     description: "Dùng ổn định, pin tốt",
//     specs: {
//       "Màn hình": "IPS LCD 6.64 inch",
//       "Chip": "Snapdragon 680",
//       "RAM": "8GB",
//       "Bộ nhớ": "128GB",
//       "Pin": "5000 mAh"
//     }
//   },

//   // ================= REALME =================
//   {
//     id: 15,
//     name: "Realme 11 Pro",
//     brand: "Realme",
//     price: 7500000,
//     image: "images/realme11.jpg",
//     description: "Camera 100MP",
//     specs: {
//       "Màn hình": "AMOLED cong 6.7 inch 120Hz",
//       "Chip": "Dimensity 7050",
//       "RAM": "8GB",
//       "Bộ nhớ": "256GB",
//       "Pin": "5000 mAh"
//     }
//   },
//   {
//     id: 16,
//     name: "Realme C55",
//     brand: "Realme",
//     price: 4500000,
//     image: "images/realmec55.jpg",
//     description: "Giá rẻ cho sinh viên",
//     specs: {
//       "Màn hình": "IPS LCD 6.72 inch",
//       "Chip": "Helio G88",
//       "RAM": "6GB",
//       "Bộ nhớ": "128GB",
//       "Pin": "5000 mAh"
//     }
//   },

//   // ================= NOKIA =================
//   {
//     id: 17,
//     name: "Nokia G42",
//     brand: "Nokia",
//     price: 4200000,
//     image: "images/nokiag42.jpg",
//     description: "Android thuần, bền bỉ",
//     specs: {
//       "Màn hình": "IPS LCD 6.56 inch",
//       "Chip": "Snapdragon 480+",
//       "RAM": "6GB",
//       "Bộ nhớ": "128GB",
//       "Pin": "5000 mAh"
//     }
//   },
//   {
//     id: 18,
//     name: "Nokia C32",
//     brand: "Nokia",
//     price: 3200000,
//     image: "images/nokiac32.jpg",
//     description: "Giá rẻ, pin tốt",
//     specs: {
//       "Màn hình": "IPS LCD 6.5 inch",
//       "Chip": "Unisoc SC9863A",
//       "RAM": "4GB",
//       "Bộ nhớ": "64GB",
//       "Pin": "5000 mAh"
//     }
//   },

//   // ================= ASUS =================
//   {
//     id: 19,
//     name: "Asus ROG Phone 7",
//     brand: "Asus",
//     price: 26000000,
//     image: "images/rog7.jpg",
//     description: "Gaming phone cao cấp",
//     specs: {
//       "Màn hình": "AMOLED 6.78 inch 165Hz",
//       "Chip": "Snapdragon 8 Gen 2",
//       "RAM": "16GB",
//       "Bộ nhớ": "512GB",
//       "Pin": "6000 mAh"
//     }
//   },
//   {
//     id: 20,
//     name: "Asus Zenfone 10",
//     brand: "Asus",
//     price: 18000000,
//     image: "images/zenfone10.jpg",
//     description: "Nhỏ gọn, mạnh mẽ",
//     specs: {
//       "Màn hình": "AMOLED 5.9 inch 144Hz",
//       "Chip": "Snapdragon 8 Gen 2",
//       "RAM": "8GB",
//       "Bộ nhớ": "256GB",
//       "Pin": "4300 mAh"
//     }
//   }
// ];

// localStorage.setItem("phones", JSON.stringify(phones));
if (!localStorage.getItem("phones")) {

  const phones = [

    // ================= APPLE =================
    {
      id: 1,
      name: "iPhone 15",
      brand: "Apple",
      price: 25000000,
      image: "images/iphone15.jpg",
      description: "Điện thoại cao cấp mới nhất của Apple",
      specs: {
        "Màn hình": "OLED 6.1 inch",
        "Chip": "Apple A16 Bionic",
        "RAM": "6GB",
        "Bộ nhớ": "128GB",
        "Pin": "3349 mAh"
      }
    },
    {
      id: 2,
      name: "iPhone 15 Pro Max",
      brand: "Apple",
      price: 33000000,
      image: "images/iphone15pm.jpg",
      description: "Phiên bản cao cấp nhất, hiệu năng mạnh",
      specs: {
        "Màn hình": "OLED 6.7 inch 120Hz",
        "Chip": "Apple A17 Pro",
        "RAM": "8GB",
        "Bộ nhớ": "256GB",
        "Pin": "4422 mAh"
      }
    },
    {
      id: 3,
      name: "iPhone 14 Pro",
      brand: "Apple",
      price: 23000000,
      image: "images/iphone14pro.jpg",
      description: "Dynamic Island, camera 48MP",
      specs: {
        "Màn hình": "OLED 6.1 inch 120Hz",
        "Chip": "Apple A16 Bionic",
        "RAM": "6GB",
        "Bộ nhớ": "128GB",
        "Pin": "3200 mAh"
      }
    },

    // ================= SAMSUNG =================
    {
      id: 4,
      name: "Samsung Galaxy S24",
      brand: "Samsung",
      price: 22000000,
      image: "images/s24.jpg",
      description: "Flagship Android cao cấp",
      specs: {
        "Màn hình": "AMOLED 6.2 inch 120Hz",
        "Chip": "Snapdragon 8 Gen 3",
        "RAM": "8GB",
        "Bộ nhớ": "256GB",
        "Pin": "4000 mAh"
      }
    },
    {
      id: 5,
      name: "Samsung Galaxy S23 FE",
      brand: "Samsung",
      price: 14000000,
      image: "images/s23fe.jpg",
      description: "Phiên bản Fan Edition",
      specs: {
        "Màn hình": "AMOLED 6.4 inch 120Hz",
        "Chip": "Exynos 2200",
        "RAM": "8GB",
        "Bộ nhớ": "128GB",
        "Pin": "4500 mAh"
      }
    },
    {
      id: 6,
      name: "Samsung Galaxy A54",
      brand: "Samsung",
      price: 8500000,
      image: "images/a54.jpg",
      description: "Tầm trung pin trâu",
      specs: {
        "Màn hình": "AMOLED 6.4 inch 120Hz",
        "Chip": "Exynos 1380",
        "RAM": "8GB",
        "Bộ nhớ": "128GB",
        "Pin": "5000 mAh"
      }
    },

    // ================= XIAOMI =================
    {
      id: 7,
      name: "Xiaomi 13",
      brand: "Xiaomi",
      price: 15000000,
      image: "images/xiaomi13.jpg",
      description: "Hiệu năng mạnh, camera tốt",
      specs: {
        "Màn hình": "AMOLED 6.36 inch 120Hz",
        "Chip": "Snapdragon 8 Gen 2",
        "RAM": "8GB",
        "Bộ nhớ": "256GB",
        "Pin": "4500 mAh"
      }
    },
    {
      id: 8,
      name: "Xiaomi 13T",
      brand: "Xiaomi",
      price: 11000000,
      image: "images/xiaomi13t.jpg",
      description: "Camera Leica, màn hình đẹp",
      specs: {
        "Màn hình": "AMOLED 6.67 inch 144Hz",
        "Chip": "Dimensity 8200",
        "RAM": "8GB",
        "Bộ nhớ": "256GB",
        "Pin": "5000 mAh"
      }
    },
    {
      id: 9,
      name: "Redmi Note 13 Pro",
      brand: "Xiaomi",
      price: 7500000,
      image: "images/redmi13pro.jpg",
      description: "Camera 200MP nổi bật",
      specs: {
        "Màn hình": "AMOLED 6.67 inch 120Hz",
        "Chip": "Snapdragon 7s Gen 2",
        "RAM": "8GB",
        "Bộ nhớ": "256GB",
        "Pin": "5100 mAh"
      }
    },
    {
      id: 10,
      name: "Redmi 12",
      brand: "Xiaomi",
      price: 4000000,
      image: "images/redmi12.jpg",
      description: "Giá rẻ cho sinh viên",
      specs: {
        "Màn hình": "IPS LCD 6.79 inch",
        "Chip": "Helio G88",
        "RAM": "4GB",
        "Bộ nhớ": "128GB",
        "Pin": "5000 mAh"
      }
    },

    // ================= OPPO =================
    {
      id: 11,
      name: "OPPO Reno 10",
      brand: "OPPO",
      price: 9000000,
      image: "images/reno10.jpg",
      description: "Camera chân dung đẹp",
      specs: {
        "Màn hình": "AMOLED 6.7 inch 120Hz",
        "Chip": "Dimensity 7050",
        "RAM": "8GB",
        "Bộ nhớ": "256GB",
        "Pin": "5000 mAh"
      }
    },
    {
      id: 12,
      name: "OPPO A78",
      brand: "OPPO",
      price: 5000000,
      image: "images/oppoa78.jpg",
      description: "Pin trâu, sạc nhanh",
      specs: {
        "Màn hình": "AMOLED 6.43 inch",
        "Chip": "Snapdragon 680",
        "RAM": "8GB",
        "Bộ nhớ": "128GB",
        "Pin": "5000 mAh"
      }
    },

    // ================= VIVO =================
    {
      id: 13,
      name: "Vivo V29",
      brand: "Vivo",
      price: 10000000,
      image: "images/vivov29.jpg",
      description: "Selfie 50MP",
      specs: {
        "Màn hình": "AMOLED cong 6.78 inch",
        "Chip": "Snapdragon 778G",
        "RAM": "8GB",
        "Bộ nhớ": "256GB",
        "Pin": "4600 mAh"
      }
    },
    {
      id: 14,
      name: "Vivo Y36",
      brand: "Vivo",
      price: 5500000,
      image: "images/vivoy36.jpg",
      description: "Dùng ổn định, pin tốt",
      specs: {
        "Màn hình": "IPS LCD 6.64 inch",
        "Chip": "Snapdragon 680",
        "RAM": "8GB",
        "Bộ nhớ": "128GB",
        "Pin": "5000 mAh"
      }
    },

    // ================= REALME =================
    {
      id: 15,
      name: "Realme 11 Pro",
      brand: "Realme",
      price: 7500000,
      image: "images/realme11.jpg",
      description: "Camera 100MP",
      specs: {
        "Màn hình": "AMOLED cong 6.7 inch 120Hz",
        "Chip": "Dimensity 7050",
        "RAM": "8GB",
        "Bộ nhớ": "256GB",
        "Pin": "5000 mAh"
      }
    },
    {
      id: 16,
      name: "Realme C55",
      brand: "Realme",
      price: 4500000,
      image: "images/realmec55.jpg",
      description: "Giá rẻ cho sinh viên",
      specs: {
        "Màn hình": "IPS LCD 6.72 inch",
        "Chip": "Helio G88",
        "RAM": "6GB",
        "Bộ nhớ": "128GB",
        "Pin": "5000 mAh"
      }
    },

    // ================= NOKIA =================
    {
      id: 17,
      name: "Nokia G42",
      brand: "Nokia",
      price: 4200000,
      image: "images/nokiag42.jpg",
      description: "Android thuần, bền bỉ",
      specs: {
        "Màn hình": "IPS LCD 6.56 inch",
        "Chip": "Snapdragon 480+",
        "RAM": "6GB",
        "Bộ nhớ": "128GB",
        "Pin": "5000 mAh"
      }
    },
    {
      id: 18,
      name: "Nokia C32",
      brand: "Nokia",
      price: 3200000,
      image: "images/nokiac32.jpg",
      description: "Giá rẻ, pin tốt",
      specs: {
        "Màn hình": "IPS LCD 6.5 inch",
        "Chip": "Unisoc SC9863A",
        "RAM": "4GB",
        "Bộ nhớ": "64GB",
        "Pin": "5000 mAh"
      }
    },

    // ================= ASUS =================
    {
      id: 19,
      name: "Asus ROG Phone 7",
      brand: "Asus",
      price: 26000000,
      image: "images/rog7.jpg",
      description: "Gaming phone cao cấp",
      specs: {
        "Màn hình": "AMOLED 6.78 inch 165Hz",
        "Chip": "Snapdragon 8 Gen 2",
        "RAM": "16GB",
        "Bộ nhớ": "512GB",
        "Pin": "6000 mAh"
      }
    },
    {
      id: 20,
      name: "Asus Zenfone 10",
      brand: "Asus",
      price: 18000000,
      image: "images/zenfone10.jpg",
      description: "Nhỏ gọn, mạnh mẽ",
      specs: {
        "Màn hình": "AMOLED 5.9 inch 144Hz",
        "Chip": "Snapdragon 8 Gen 2",
        "RAM": "8GB",
        "Bộ nhớ": "256GB",
        "Pin": "4300 mAh"
      }
    }
  ]; // <-- Đóng mảng tại đây

  // Lưu vào localStorage ngay sau khi khai báo xong mảng
  localStorage.setItem("phones", JSON.stringify(phones));

} // <-- Đóng lệnh if tại đây
