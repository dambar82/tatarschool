<?php 
defined('C5_EXECUTE') or die('Access Denied.');

/*
Show installed 4Concrete5 add-ons. 
*/

?>
<div class="row">
	<div class="col-sm-6">

	<table class="table 4c5-packages">
		<thead>
			<tr>
				<th><?php  echo t('Add-on'); ?></th>
				<th><?php  echo t('Installed version'); ?></th>
				<th></th>
			</tr>
		</thead>
		<tfoot>
		</tfoot>
		<tbody>
		<?php 
		if (count($packages) == 0) {
			?>
			<td colspan="3">
				<?php  echo t('You have not installed any 4Concrete5 package yet.'); ?>
			</td>
			<?php 
		} else {
			foreach ($packages as $pkg) {
				?>	
				<tr>
					<td><?php  echo $pkg->getPackageName(); ?></td>
					<td><span class="badge"><?php  echo $pkg->getPackageVersion(); ?></span></td>
					<td><?php 

						if ($pkg->getSettingsPath()) {
							?>
							<a href="<?php  echo $this->url($pkg->getSettingsPath()); ?>" class="btn btn-default">
								<i class="fa fa-cog"></i>
							</a>	
							<?php 
						} else {
							?>
							<button type="button" class="btn btn-default disabled">
								<i class="fa fa-cog"></i>
							</button>	
							<?php 
						}
						
					?></td>
				</tr>
				<?php 
			}
		}
		?>
		</tbody>
	</table>

	</div>
</div>