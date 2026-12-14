document.addEventListener('DOMContentLoaded', function () {

    const toast = document.getElementById('resultToast');

    let toastTimer;

    document.querySelectorAll('[data-demo-app]').forEach(function (button) {

        button.addEventListener('click', function () {

            clearTimeout(toastTimer);

            toast.textContent = button.dataset.demoApp + ' — Chỉ minh họa UI/UX, không mở hoặc cài đặt ứng dụng.';

            toast.hidden = false;

            toastTimer = setTimeout(function () {

                toast.hidden = true;

            }, 2200);

        });

    });

    /* ẢNH CHƯA ĐƯỢC THÊM VÀO THƯ MỤC IMG */

    document.querySelectorAll('.preview-img, .event-img').forEach(function (image) {

        function showPlaceholder() {

            image.hidden = true;

            image.parentElement.classList.add('asset-missing');

        }

        image.addEventListener('error', showPlaceholder);

        if (image.complete && image.naturalWidth === 0) {

            showPlaceholder();

        }

    });

});
