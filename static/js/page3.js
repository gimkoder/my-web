let currentItems = [];
function search() {
            const value = document.getElementById("searchInput").value;

            fetch(`/search?rgnNm=${value}`)
                .then(res => res.json())
                .then(data => {
                    const resultDiv = document.getElementById("result");
                    resultDiv.innerHTML = "";
                    // 🔥 실제 데이터 위치 (API 구조 대응)
                    const items = data?.body?.items || [];
                    currentItems = items;
                    // console.log(items[0]);
                    // console.log(items[0].item);
                    if (items.length === 0) {
                        resultDiv.innerHTML = "<p>검색 결과 없음</p>";
                        return;
                    }

    // 🔥 테이블 생성
                    let table = `
                        <table border="1">
                            <tr>
                                <th>충전소 이름</th>
                                <th>주소</th>
                                <th>충전 용량(kW)</th>
                                <th>충전 방식</th>
                                <th>충전 횟수</th>
                                <th>총 충전량(kWh)</th>
                            </tr>
                    `;

                    items.forEach(wrapper => {
                        const item = wrapper;
                        table += `
                            <tr>
                                <td>${item.chgstnNm || "없음"}</td>
                                <td>
                                    ${item.roadNmAddr || ""}
                                    
                                </td>
                                <td>${item.chrgrCpct || ""}</td>
                                <td>${item.chrgrFrm || ""}</td>
                                <td>${item.adupChgfrq || ""}</td>
                                <td>${item.adupChgcpcy || ""}</td>
                            </tr>
                        `;
                    });

                    table += "</table>";

                    resultDiv.innerHTML = table;
                })
                .catch(err => {
                    console.error(err);
                });
            
        }
function goToRecommend() {
    // 🔥 현재 items 저장
    sessionStorage.setItem("items", JSON.stringify(currentItems));

    // 🔥 page2 이동
    window.location.href = "http://127.0.0.1:5000/api_page2";
}        