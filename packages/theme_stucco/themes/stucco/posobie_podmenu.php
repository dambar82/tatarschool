<?php  
defined('C5_EXECUTE') or die("Access Denied.");
$this->inc('inc/header.php');
?>


<!--  Main Contents -->
	<div id="main-content" class="main-container">
		<div class="main-content-inner clearfix">
		<?php  
			$a = new Area('Page Header');
			$a->enableGridContainer();
			$a->display($c);
		?>				
		<div class="container">
			<div class="row">
				<div id="primary" class="content-primary col-md-12">
					<main role="main">
						<article>
							<?php  
								$a = new Area('Main');
									$a->setAreaGridMaximumColumns(12);
									$a->display($c);
									?>
								</article>
							</main>
						</div>

					</div>
				</div>
				
        		<?php  
				$a = new Area('Page Footer');
				$a->enableGridContainer();
				$a->display($c);
			?>

			</div>
		</div><!-- // Main Contents -->

<?php   $this->inc('inc/footer.php'); ?>

