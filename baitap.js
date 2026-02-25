
let names = ["iPhone 15", "Samsung S23", "Oppo Reno", "Xiaomi 13", "Nokia C20"];
let prices = [1200, 900, 450, 600, 80];
let stocks = [10, 5, 0, 8, 15];

let choice;
do {
    choice = +prompt(`
1. Lọc sản phẩm cao cấp (>500)
2. Kiểm định trạng thái dữ liệu
3. Tính tổng giá trị kho
4. Giảm giá 10%
5. Tìm kiếm sản phẩm
6. Báo cáo tồn kho
7. Thoát
Nhập lựa chọn (1-7):
`);

    switch (choice) {
        case 1: {
            let premiumProducts = names.filter((name, index) => {
                return prices[index] > 500;
            });
            alert("Sản phẩm cao cấp:\n" + premiumProducts.join("\n"));
            break;
        }

        case 2: {
            let isOutOfStock = stocks.some(stock => stock === 0);
            let isAllPriceAbove100 = prices.every(price => price > 100);
            alert(
                "Có sản phẩm hết hàng: " + isOutOfStock +
                "\nTất cả giá > 100: " + isAllPriceAbove100
            );
            break;
        }

        case 3: {
            let totalInventoryValue = prices.reduce((total, price, index) => {
                return total + price * stocks[index];
            }, 0);
            alert("Tổng giá trị tài sản trong kho: " + totalInventoryValue);
            break;
        }

        case 4: {
            prices = prices.map(price => price * 0.9);
            alert("Đã giảm giá 10% cho toàn bộ sản phẩm");
            break;
        }

        case 5: {
            let searchKeyword = prompt("Nhập từ khóa tìm kiếm:");

            let searchResult = names
                .map((name, index) => {
                    return {
                        name: name,
                        price: prices[index],
                        stock: stocks[index]
                    };
                })
                .filter(product => {
                    return product.name.toLowerCase().includes(searchKeyword.toLowerCase());
                });

            if (searchResult.length === 0) {
                alert("Không tìm thấy sản phẩm");
            } else {
                let output = "Kết quả tìm kiếm:\n";
                searchResult.forEach(item => {
                    output += `${item.name} - ${item.price} - ${item.stock}\n`;
                });
                alert(output);
            }
            break;
        }

        case 6: {
            let stockStatusList = stocks.map(stock => {
                return stock > 0 ? "Còn hàng" : "Hết hàng";
            });

            let report = "      BÁO CÁO TỒN KHO      \n";
            names.forEach((name, index) => {
                report += `${name} - ${stockStatusList[index]}\n`;
            });
            alert(report);
            break;
        }

        case 7: {
            alert("Hẹn gặp lại!");
            break;
        }

        default: {
            alert("Lựa chọn không hợp lệ!");
        }
    }

} while (choice !== 7);