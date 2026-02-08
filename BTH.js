let players = [];
let goals = [];
let choice;

/**
 * @description Hàm thêm thông tin cầu thủ kèm theo mảng
 * @param {*} playersName tên cầu thủ
 * @param {*} goal số bàn thắng của cầu thủ
 */
const addPlayer = (playersName, goal) => {
    players.push(playersName);
    goals.push(goal);
}

/**
 * @description In ra danh sách cầu thủ và bàn thắng của họ
 */
const showSquad = () => {
    // Duyệt qua 1 mảng bất kỳ do 2 mảng luôn luôn có số lượng phần tử bằng nhau
    if (players.length === goals.length) {
        for (let i = 0; i< players.length; i++) {
            console.log(`${i+1}. ${players[i]} - ${goals[i]} bàn`);
        }
    } else {
        alert("Dữ liệu không hợp lệ. Hãy kết thúc chương trình và nhập lại")
    }
}

/**
 * @description Hàm tính tổng bàn thắng của đội
 * @returns Tổng số bàn thắng
 */
const getTotalGoals = () => {
    let total;
    for (let i= 0; i < goals.length; i++) {
        total += goals[i];
    }

    return total;
}

/**
 * @description tìm kiếm thông tin cầu thủ có số bàn thắng cao nhất
 * @returns Thông tin cầu thủ có số bàn thắng lớn nhất
 */
const findMostGoals = () => {
    // Ví dụ: goals = [10, 40, 50, 100, 30]

    let max = goals[0];
    let maxIndex = 0;
    for (let i = 0; i < goals.length; i++) {
        if (goals[i] > max) {
            max = goals[i];

            maxIndex = i;
        }
    }

    // return ...
    return players[maxIndex];
}


do {
    choice = +prompt(`
--- QUẢN LÝ ĐỘI BÓNG ---

    1. Nhập cầu thủ mới

    2. Xem danh sách đội hình

    3. Xem thành tích toàn đội

    4. Tìm Vua phá lưới

    0. Thoát`);
switch (choice) {
    case 1:
        // Lấy tên và số bàn thắng từ người dùng
        const playersName = prompt("Nhập tên cầu thủ");
        const goal = +prompt("Nhập số bàn thắng");

        // Thêm tên và số bàn thắng vào mảng
        addPlayer(playersName, goal);
        alert("Thêm thông tin cầu thủ thành công.");
        break;
    case 2:
        showSquad();
        break;
    case 3:
        // Gọi hàm
        const totalGoal = getTotalGoals();
        console.log(`Tổng số bàn thắng của toàn đội là: ${totalGoal}`);
        break;
    case 4:
        const playerMaxGoal = findMostGoals();
        console.log(`Cầu thủ có số bàn thắng cao nhất là: ${playerMaxGoal}`);
        
        break;
    case 0:
        alert(`Đang thoát chương trình`);
        console.log(`Chương trình đang thoát`);
        
        break;

    default:
        alert("Không hợp lệ, vui lòng chọn lại!")
        break;
}
    
} while (choice !== 0);