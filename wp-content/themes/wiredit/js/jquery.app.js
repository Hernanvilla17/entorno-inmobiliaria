jQuery(document).ready(function($) {
    const $range = $(".js-range-slider");

    $range.ionRangeSlider({
        skin: "flat",
        min: 0,
        from: 0,
        type: 'double',
        prefix: "$",
        grid: true,
        grid_num: 10,
        prettify_enabled: true,
        prettify_separator: ",",
        onFinish: function (data) {
            $('#min_price').val(data.from);
            $('#max_price').val(data.to);
        }
    });


    $('select').niceSelect();

    // Después:
    $('select').not('.vacantes-native').niceSelect();
    
    $('.filtro-select').on('change', function () {
        console.log('change')
        const filtroCambiado = $(this).data('filtro');
        const tipo = $('#filtro-tipo').val();
        const ubicacion = $('#select-address').val();
        const price = $('#price_range').val();

        // Mostrar loader y desactivar todos los selects
        $('.filtro-select').prop('disabled', true);
        $(`#loader-${filtroCambiado}`).show();

        $.ajax({
            url: '/wp-admin/admin-ajax.php',
            method: 'POST',
            dataType: 'json',
            data: {
                action: 'filtrar_filtros',
                tipo: tipo,
                ubicacion: ubicacion,
                price: price,
                changed: filtroCambiado
            },
            success: function (data) {
                if (data.success) {
                    if (filtroCambiado !== 'tipo') {
                        $('#filtro-tipo').html(data.tipos);
                    }
                    if (filtroCambiado !== 'ubicacion') {
                        $('#select-address').html(data.ubicaciones);
                    }
                    if (filtroCambiado !== 'price') {
                        $('#price_range').html(data.precios);
                    }
                }
            },
            complete: function () {
                $('.filtro-select').prop('disabled', false);
                $(`#loader-${filtroCambiado}`).hide();
                $('select').niceSelect('update'); // <- para que funcione visualmente después del AJAX
            }
        });
    });

});
