
$('.btn-top').click(function(){
        $('.visible').slideUp('slow');
 	$('.box').removeClass('visible');
 
       
    });


$('.button1').click(function(){
        $('.bl1').slideDown('slow');
        $('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl1').addClass('visible');   
       
    });
$('.button2').click(function(){
        $('.bl2').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl2').addClass('visible');   
       
    });
$('.button3').click(function(){
        $('.bl3').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl3').addClass('visible');   
       
    });
$('.button4').click(function(){
        $('.bl4').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl4').addClass('visible');    
       
    });
$('.button5').click(function(){
        $('.bl5').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl5').addClass('visible');    
       
    });
$('.button6').click(function(){
        $('.bl6').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl6').addClass('visible');    
       
    });
$('.button7').click(function(){
        $('.bl7').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl7').addClass('visible');    
       
    });
$('.button8').click(function(){
        $('.bl8').fadeIn('slow'); 
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl8').addClass('visible');   
       
    });
$('.button9').click(function(){
        $('.bl9').fadeIn('slow'); 
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl9').addClass('visible');   
       
    });
$('.button10').click(function(){
        $('.bl10').fadeIn('slow'); 
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl10').addClass('visible');   
       
    });
$('.button11').click(function(){
        $('.bl11').slideDown('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl11').addClass('visible');   
       
    });
$('.button12').click(function(){
        $('.bl12').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl12').addClass('visible');   
       
    });
$('.button13').click(function(){
        $('.bl13').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl13').addClass('visible');   
       
    });
$('.button14').click(function(){
        $('.bl14').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl14').addClass('visible');    
       
    });
$('.button15').click(function(){
        $('.bl15').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl15').addClass('visible');    
       
    });
$('.button16').click(function(){
        $('.bl16').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl16').addClass('visible');    
       
    });
$('.button17').click(function(){
        $('.bl17').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl17').addClass('visible');    
       
    });
$('.button18').click(function(){
        $('.bl18').fadeIn('slow'); 
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl18').addClass('visible');   
       
    });
$('.button19').click(function(){
        $('.bl19').fadeIn('slow'); 
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl19').addClass('visible');   
       
    });
$('.button20').click(function(){
        $('.bl20').fadeIn('slow'); 
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl20').addClass('visible');   
       
    });	

$('.button21').click(function(){
        $('.bl21').slideDown('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl21').addClass('visible');   
       
    });
$('.button22').click(function(){
        $('.bl22').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl22').addClass('visible');   
       
    });
$('.button23').click(function(){
        $('.bl23').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl23').addClass('visible');   
       
    });
$('.button24').click(function(){
        $('.bl24').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl24').addClass('visible');    
       
    });
$('.button25').click(function(){
        $('.bl25').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl25').addClass('visible');    
       
    });
$('.button26').click(function(){
        $('.bl26').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl26').addClass('visible');    
       
    });
$('.button27').click(function(){
        $('.bl27').fadeIn('slow');
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl27').addClass('visible');    
       
    });
$('.button28').click(function(){
        $('.bl28').fadeIn('slow'); 
	$('.box').removeClass('visible');
        $('.box').removeClass('hiden');
        $('.bl28').addClass('visible');   
       
    });
	
	

$(document).ready(function () {
	var objToStick = $(".objts"); //Получаем нужный объект
	var topOfObjToStick = $(objToStick).offset().top; //Получаем начальное расположение нашего блока

	$(window).scroll(function () {
		var windowScroll = $(window).scrollTop(); //Получаем величину, показывающую на сколько прокручено окно

		if (windowScroll > topOfObjToStick-130) { // Если прокрутили больше, чем расстояние до блока, то приклеиваем его
			$(objToStick).addClass("topWindow");
		} else {
			$(objToStick).removeClass("topWindow");
		};
	});
});










