$('.tea-slider').slick();

$( function() {
    $( "#accordion" ).accordion();
} );

new WOW({
    animateClass: 'animate__animated',
}).init();


$(document).ready(function() {

    $('.image-popup').magnificPopup({
        type: 'image',
        closeOnContentClick: true,
        closeBtnInside: false,
        fixedContentPos: true,
        mainClass: 'mfp-img-mobile',
        image: {
            verticalFit: true,
            titleSrc: function(item) {
                return $(item.el).find('img').attr('alt');
            }
        },
        zoom: {
            enabled: true,
            duration: 300
        }
    });

    $('.open-popup-link').magnificPopup({
        type: 'inline',
        midClick: true,
        showCloseBtn: false,
        closeOnBgClick: false
    });

    $('#orderForm').submit(function(e) {
        e.preventDefault();

        let isValid = true;
        let errorMessage = '';

        $('#orderForm .form-control').each(function() {
            if (!$(this).val().trim()) {
                isValid = false;
                errorMessage = 'Все поля должны быть заполнены';
                return false;
            }
        });

        const zipCode = $('#validationZipCode').val().trim();
        if (isValid && !/^\d{6}$/.test(zipCode)) {
            isValid = false;
            errorMessage = 'Индекс должен содержать ровно 6 цифр';
        }

        if (!isValid) {
            alert(errorMessage);
            return;
        }

        $('#orderForm').hide();

        $.magnificPopup.open({
            items: {
                src: '#test-popup'
            },
            type: 'inline'
        });
    });

    $('#validationZipCode').on('input', function() {
        this.value = this.value.replace(/[^\d]/g, '');
    });

    $("#validationPhoneNumber").inputmask({"mask": "(999) 999-9999"});

});

