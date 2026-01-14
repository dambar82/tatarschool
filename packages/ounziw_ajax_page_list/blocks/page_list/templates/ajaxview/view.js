$('body').on('click','ul.pagination a',function(){
    var $form = $(this);
    var $outputplace = $(this).closest('div.ccm-custom-style-container');
    // c5 outputs <div class="ccm-custom-style-container ccm-custom-style-XXX" >
    // gets ccm-custom-style-XXX by splitting the space and selecting the second class attribute.
    var $outputclass = $($outputplace).get(0).className.split(" ")[1];
    $.ajax({
        type: 'GET',
        url: $form.attr('href'),
        dataType: 'html'
    }).done(function(data) {
        var $outputdata = $(data).find("."+$outputclass);
        $outputplace.html($outputdata);
    });
    return false;
});
