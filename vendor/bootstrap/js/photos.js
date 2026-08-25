$(function() {
    let photos = [
        {title: "마스터십 결과발표회", date: "2025.01.21", image: ["img/seminar/mastership_1.jpg", "img/seminar/mastership_2.jpg"]},
        {title: "2024 송년회", date: "2024.12.26", image: ["img/event/party_8.jpg"]},
        {title: "2024 한국소프트웨어종합학술대회(KSC 2024)", date: "2024.12.18-2024.12.20, 여수엑스포컨벤션센터", image: ["img/domestic_conference/KSC2024_1.jpg", "img/domestic_conference/KSC2024_2.jpg", "img/domestic_conference/KSC2024_3.jpg"]},
        {title: "NeurIPS 2024", date: "2024.12.10-2024.12.15, Vancouver, Canada", image: ["img/international_conference/NeurIPS2024_1.jpg", "img/international_conference/NeurIPS2024_2.jpg", "img/international_conference/NeurIPS2024_3.jpg"]},
        {title: "2024 한국데이터베이스컨퍼런스(KDBC 2024)", date: "2024.11.01-2024.11.02, 제주 휘닉스아일랜드", image: ["img/domestic_conference/KDBC2024_1.jpg", "img/domestic_conference/KDBC2024_2.jpg", "img/domestic_conference/KDBC2024_3.jpg", "img/domestic_conference/KDBC2024_4.jpg", "img/domestic_conference/KDBC2024_5.jpg", "img/domestic_conference/KDBC2024_6.jpg", "img/domestic_conference/KDBC2024_7.jpg"]},
        {title: "2024 후기학위수여식", date: "2024.08.23", image: ["img/event/graduate_6.jpg"]},
        {title: "랩미팅 및 세미나", image: ["img/seminar/lab_seminar.jpg", "img/seminar/lab_meeting.jpg"]},
        {title: "2024 데이터지능 워크샵", date: "2024.07.11-2024.07.12, 속초 롯데리조트", image: ["img/domestic_conference/DIWORKSHOP2024.jpg"]},
        {title: "기타 연구실행사", date: "2024.07.11", image: ["img/event/photoism_3.jpg"]},
        {title: "2024 한국컴퓨터종합학술대회(KCC 2024)", date: "2024.06.26-2024.06.28, 제주국제컨벤션센터", image: ["img/domestic_conference/KCC2024_1.jpg", "img/domestic_conference/KCC2024_2.jpg", "img/domestic_conference/KCC2024_3.jpg", "img/domestic_conference/KCC2024_4.jpg", "img/domestic_conference/KCC2024_5.jpg", "img/domestic_conference/KCC2024_6.jpg"]},
        {title: "콩국수 회식", date: "2024.06.24", image: ["img/event/party_7.jpg"]},
        {title: "2024 스승의날", date: "2024.05.15", image: ["img/event/teachers_day_2.jpg"]},
        {title: "2024 전기학위수여식", date: "2024.02.23", image: ["img/event/graduate_5.jpg"]},
        {title: "탕화쿵푸", date: "2024.01.11", image: ["img/event/party_6.jpg"]},
        {title: "2024 신년회", date: "2024.01.03", image: ["img/event/party_4.jpg", "img/event/party_5.jpg"]},
        {title: "2023 한국소프트웨어종합학술대회(KSC 2023)", date: "2023.12.20-2023.12.22, 부산 벡스코", image: ["img/domestic_conference/KSC2023_1.jpg", "img/domestic_conference/KSC2023_2.jpg", "img/domestic_conference/KSC2023_3.jpg"]},
        {title: "송연주 신혜수 초심 파티", date: "2023.12.05", image: ["img/event/party_2.jpg", "img/event/party_3.jpg"]},
        {title: "기타 연구실행사", date: "2023.12.05", image: ["img/event/photoism_1.jpg", "img/event/photoism_2.jpg"]},
        {title: "콤바크 회식", date: "2023.11.20", image: ["img/event/party_1.jpg"]},
        {title: "2023 한국데이터베이스컨퍼런스(KDBC 2023)", date: "2023.11.03-2023.11.04, 웨스틴 조선 부산 호텔, 부경대학교", image: ["img/domestic_conference/KDBC2023_1.jpg", "img/domestic_conference/KDBC2023_2.jpg", "img/domestic_conference/KDBC2023_3.jpg"]},
        {title: "교수님 생신", date: "2023.09.13", image: ["img/event/birthday.jpg"]},
        {title: "2023 후기학위수여식", date: "2023.08.24", image: ["img/event/graduate_3.jpg", "img/event/graduate_4.jpg"]},
        {title: "2023 한국컴퓨터종합학술대회(KCC 2023)", date: "2023.06.02-2023.06.04, 제주국제컨벤션센터", image: ["img/domestic_conference/KCC2023_1.jpg", "img/domestic_conference/KCC2023_2.jpg"]},
        {title: "SERA 2023 (21st IEEE/ACIS International Conference on Software Engineering, Management and Applications)", date: "2023.05.23-2023.05.25, Orlando, USA", image: ["img/international_conference/SERA2023.jpg"]},
        {title: "2023 스승의날", date: "2023.05.15", image: ["img/event/teachers_day_1.jpg"]},
        {title: "연구실 야유회", date: "2023.04.14, 리움 미술관", image: ["img/event/gallery.jpg"]},
        {title: "2023 전기학위수여식", date: "2023.02.23", image: ["img/event/graduate_1.jpg", "img/event/graduate_2.jpg"]},
    ];

    const step = 7;
    let currentPage = 1;
    const totalPage = Math.ceil(photos.length / step);

    function showPhotos(page) {
        $("#photoGallery").empty();
        let start = (page - 1) * step;
        let end = start + step;
        let photosToShow = photos.slice(start, end);

        photosToShow.forEach(photo => {
            let date = photo.date ? `<li>${photo.date}</li>` : "";
            let images = `<div class="row">`;
            photo.image.forEach((img) => {
                images += `
                <div class="col-12 col-md-6 col-lg-4 mb-4">
                    <img src="${img}">
                </div>
                `;
            });
            images += `</div>`;

            $("#photoGallery").append(`
                <div class="col-12">
                    <div class="photo">
                        <h3>&#9632; ${photo.title}</h3>
                        <ul>
                            ${date}
                            ${images}
                        </ul>
                    </div>
                </div>
            `);
        });

        updatePage();
    }

    function scrollToTop() {
        $("html, body").animate({ scrollTop: 0 }, "slow");
    }

    function updatePage() {
        $("#pagination").empty();
        for (let i = 1; i <= totalPage; i++) {
            let li = $("<li>").addClass("page-item").append(
                $("<a>").addClass("page-link").text(i).attr("href", `?page=${i}`).click(function (e) {
                    e.preventDefault();
                    currentPage = i;
                    showPhotos(currentPage);
                    scrollToTop();
                })
            );

            if (i === currentPage) {
                li.addClass("active");
            }

            $("#pagination").append(li);
        }
    }

    showPhotos(currentPage);
});