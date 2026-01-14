$(document).ready(function(){
    
    // Плавная прокрутка для якорей
    $('a[href^="#"], a[href^="."]').click(function(){
        var scroll_el = $(this).attr('href');
        if ($(scroll_el).length != 0) {
            $('html, body').animate({ 
                scrollTop: $(scroll_el).offset().top 
            }, 700);
        }
        return false;
    });
    
    // Sticky элемент с проверками
    var StickyElement = function(node){
        var doc = $(document),
            fixed = false,
            anchor = node.find('.sticky-anchor'),
            content = node.find('.sticky-content');
        
        // Если нет нужных элементов - выходим
        if(anchor.length === 0 || content.length === 0) {
            console.warn('StickyElement: Не найдены .sticky-anchor или .sticky-content');
            return;
        }
        
        var onScroll = function(e){
            try {
                var docTop = doc.scrollTop();
                
                // Безопасное получение offset
                var anchorOffset = anchor.offset();
                if(!anchorOffset) {
                    console.warn('StickyElement: Не удалось получить offset для anchor');
                    return;
                }
                
                var anchorTop = anchorOffset.top;
                
                console.log('scroll', docTop, anchorTop);
                
                if(docTop > anchorTop){
                    if(!fixed){
                        anchor.height(content.outerHeight());
                        content.addClass('fixed');
                        fixed = true;
                    }
                } else {
                    if(fixed){
                        anchor.height(0);
                        content.removeClass('fixed');
                        fixed = false;
                    }
                }
            } catch(error) {
                console.error('StickyElement error:', error);
            }
        };
        
        $(window).on('scroll', onScroll);
        
        // Вызываем сразу при загрузке
        onScroll();
    };
    
    // Инициализируем только если элемент существует
    if($('#sticky').length > 0) {
        var demo = new StickyElement($('#sticky'));
    } else {
        console.warn('Элемент #sticky не найден на странице');
    }
    
});
