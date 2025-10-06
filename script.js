document.addEventListener("DOMContentLoaded", function() {
    // Lấy tất cả các mục trong dòng thời gian
    const timelineItems = document.querySelectorAll('.timeline-item');

    // Hàm kiểm tra xem một phần tử có trong khung nhìn hay không
    const isElementInViewport = (el) => {
        const rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    };

    // Hàm xử lý hiệu ứng khi cuộn trang
    const handleScrollAnimation = () => {
        timelineItems.forEach(item => {
            if (isElementInViewport(item)) {
                item.classList.add('visible');
            }
        });
    };
    
    // Sử dụng Intersection Observer để tối ưu hiệu suất
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Ngừng theo dõi sau khi đã hiện ra
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1 // Kích hoạt khi 10% phần tử lọt vào màn hình
    });

    timelineItems.forEach(item => {
        observer.observe(item);
    });
});