// 🔥 거리 계산 함수
function getDistance(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(lat1 * Math.PI / 180) *
        Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLng / 2) ** 2;

    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}


// 🔥 카카오 SDK 로드 이후 실행
kakao.maps.load(function () {

    const items = JSON.parse(sessionStorage.getItem("items")) || [];

    console.log("받은 데이터:", items);

    if (items.length === 0) {
        document.getElementById("result").innerHTML = "<p>데이터 없음</p>";
        return;
    }

    // 🔥 사용자 위치 가져오기
    navigator.geolocation.getCurrentPosition(position => {

        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;

        console.log("내 위치:", userLat, userLng);

        const geocoder = new kakao.maps.services.Geocoder();

        // 🔥 주소 → 좌표 + 거리 계산
        const promises = items.map(item => {
            return new Promise(resolve => {

                if (!item.roadNmAddr) {
                    resolve({ ...item, distance: Infinity });
                    return;
                }

                geocoder.addressSearch(item.roadNmAddr, function (result, status) {

                    if (status === kakao.maps.services.Status.OK) {

                        const lat = result[0].y;
                        const lng = result[0].x;

                        const distance = getDistance(userLat, userLng, lat, lng);

                        resolve({ ...item, distance });

                    } else {
                        resolve({ ...item, distance: Infinity });
                    }
                });
            });
        });

        // 🔥 정렬 + 출력
        Promise.all(promises).then(sortedItems => {

            sortedItems.sort((a, b) => a.distance - b.distance);

            renderTable(sortedItems);

        });

    }, () => {
        document.getElementById("result").innerHTML = "<p>위치 정보를 가져올 수 없습니다.</p>";
    });

});


// 🔥 테이블 출력
function renderTable(items) {

    let table = `
        <table border="1">
            <tr>
                <th>충전소 이름</th>
                <th>주소</th>
                <th>거리(km)</th>
                <th>충전 용량</th>
                <th>충전 횟수</th>
            </tr>
    `;

    items.forEach(item => {
        table += `
            <tr>
                <td>${item.chgstnNm || ""}</td>
                <td>${item.roadNmAddr || ""}</td>
                <td>${item.distance === Infinity ? "계산불가" : item.distance.toFixed(2)}</td>
                <td>${item.chrgrCpct || ""}</td>
                <td>${item.adupChgfrq || ""}</td>
            </tr>
        `;
    });

    table += "</table>";

    document.getElementById("result").innerHTML = table;
}