$(document).ready(function(){
    $('.header').height($(window).height());
})

$(function () {
    function performSearch() {
        const q = $('#searchInput').val().trim().toLowerCase();
        $('#gallery .gallery-item').each(function () {
            const title = $(this).data('title') ? $(this).data('title').toString().toLowerCase() : '';
            const txtMatch = q === '' || title.indexOf(q) !== -1;
            $(this).toggle(txtMatch && passesFilter($(this)));
        });
    }

    let activeFilter = 'all';
    function passesFilter($item) {
        if (activeFilter === 'all') return true;
        const cats = $item.data('category') ? $item.data('category').toString().split(' ') : [];
        return cats.indexOf(activeFilter) !== -1;
    }

    $('#filters').on('click', '.btn-filter', function (e) {
        e.preventDefault();
        const $btn = $(this);
        $('#filters .btn-filter').removeClass('active');
        $btn.addClass('active');
        activeFilter = $btn.data('filter') || 'all';
        performSearch();
    });

    $('#searchInput').on('input', performSearch);
    $('#searchBtn').on('click', performSearch);

    performSearch();
})