<?php   defined('C5_EXECUTE') or die("Access Denied.");
?>

		<!-- Footer -->
		<div class="footer-container">
			<footer class="footer-content-inner" role="contentinfo">
				<div class="container">
					<div class="row">
						<!-- Footer Navigation -->
						<div class="footer-nav col-sm-6">
							<?php  
							$a = new GlobalArea('Footer Navigation');
							$a->display();
							?>
						</div><!-- //Footer Navigation -->
						<!-- Social Button -->
						<div class="social-button col-sm-6">
							<nav>
								<?php  
								$a = new GlobalArea('Footer Social');
								$a->display();
								?>
							</nav>
						</div><!-- //Social Button -->
						<div class="copyright col-sm-12">
							<?php  
							$a = new GlobalArea('Footer Copyright');
							$a->display();
							?>
						</div>
						<div id="scroll-page-top">
							<a href="#container" class="top"><?php   echo t('Back to Top')?></a>
						</div>
					</div>
				</div>
			</footer>
		</div><!-- //Footer -->

    	</div>

		<?php    Loader::element('footer_required'); ?>

        <script src="<?php   echo $view->getThemePath()?>/js/main.js"></script>
<!-- Yandex.Metrika counter -->
<script type="text/javascript">
    (function (d, w, c) {
        (w[c] = w[c] || []).push(function() {
            try {
                w.yaCounter23658844 = new Ya.Metrika({
                    id:23658844,
                    clickmap:true,
                    trackLinks:true,
                    accurateTrackBounce:true,
                    webvisor:true
                });
            } catch(e) { }
        });

        var n = d.getElementsByTagName("script")[0],
            s = d.createElement("script"),
            f = function () { n.parentNode.insertBefore(s, n); };
        s.type = "text/javascript";
        s.async = true;
        s.src = "https://mc.yandex.ru/metrika/watch.js";

        if (w.opera == "[object Opera]") {
            d.addEventListener("DOMContentLoaded", f, false);
        } else { f(); }
    })(document, window, "yandex_metrika_callbacks");
</script>
<noscript><div><img src="https://mc.yandex.ru/watch/23658844" style="position:absolute; left:-9999px;" alt="" /></div></noscript>
<!-- /Yandex.Metrika counter -->

    </body>
</html>
