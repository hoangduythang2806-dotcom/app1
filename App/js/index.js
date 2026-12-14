document.addEventListener('DOMContentLoaded', function () {

    const toast =
        document.getElementById('toast');

    const actionButtons =
        document.querySelectorAll('[data-action]');

    const tabButtons =
        document.querySelectorAll('[data-tab]');

    let toastTimer;


    /* ========================================
       HIỂN THỊ THÔNG BÁO
    ======================================== */

    function showToast(message) {

        if (!toast) {

            return;

        }

        clearTimeout(toastTimer);

        toast.textContent = message;

        toast.classList.add('active');

        toastTimer = setTimeout(function () {

            toast.classList.remove('active');

        }, 1800);

    }


    /* ========================================
       TƯƠNG TÁC ỨNG DỤNG
    ======================================== */

    actionButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            const action =
                button.dataset.action;

            showToast('Demo: ' + action);

        });

    });


    /* ========================================
       DANH SÁCH TAB
    ======================================== */

    const tabs = {

        today: 'Hôm nay',

        games: 'Trò chơi',

        apps: 'Ứng dụng',

        arcade: 'Arcade',

        search: 'Tìm kiếm'

    };


    /* ========================================
       THANH ĐIỀU HƯỚNG
    ======================================== */

    tabButtons.forEach(function (button) {

        button.addEventListener('click', function () {

            const tab =
                button.dataset.tab;


            if (tab === 'today') {

                window.scrollTo({

                    top: 0,

                    behavior: 'smooth'

                });

                return;

            }


            if (tab === 'search') {

                window.location.href =
                    './search.html';

                return;

            }


            showToast(

                (tabs[tab] || tab) +
                ' - Trang chưa xây dựng'

            );

        });

    });

});
