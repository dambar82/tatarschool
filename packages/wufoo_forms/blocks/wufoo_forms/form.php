<?php  
defined('C5_EXECUTE') or die(_("Access Denied."));
$uh = Loader::helper('concrete/urls');
$fm = Loader::helper('form');

if($wufoo_script){
	$state = t('Replace');
}else{
	$state = t('Insert');
}

?>
<div class="ccm-ui">
	<div style="display: none;">
	<?php  echo $fm->textarea('wufoo_script',$wufoo_script)?>
	</div>
	<a href="<?php  echo URL::to('/wufooforms/tools/getform'); ?>" id="insert-wufoo-form" class="btn btn-info dialog-launch" dialog-width="640" dialog-height="480" dialog-modal="true" dialog-title="<?php  echo t('Add')?> Wufoo <?php  echo t('Form')?>" dialog-on-close="$('#wufoo_script').html($('#added-form').html())" onClick="javascript:;"><?php  echo $state?> Wufoo <?php  echo t('Form')?></a>
	<br/><br/>
	<div id="added-form">
	<?php   
	if($wufoo_script){
		echo $wufoo_script;
	}
	?>
	</div>
</div>
