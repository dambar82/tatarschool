<?php 
namespace Concrete\Package\BackgroundImageOverlay\Block\BackgroundImageOverlay;

use Concrete\Core\Block\BlockController;
use Core;

class Controller extends BlockController
{

    protected $btInterfaceHeight = 650;
    protected $btInterfaceWidth = 485;
    protected $btCacheBlockOutput = true;
    protected $btExportFileColumns = array('fID');
    protected $btIgnorePageThemeGridFrameworkContainer = true;
    protected $btTable = 'btBackgroundImageOverlay';
    protected $btDefaultSet = 'multimedia';

    public function getBlockTypeDescription()
    {
        return t('Add a full screen background image and overlay on your pages.');
    }

    public function getBlockTypeName()
    {
        return t('Background Image and Overlay');
    }

    public function registerViewAssets($outputContent = '')
    {
        $this->requireAsset('javascript', 'jquery');
    }

    public function validate($args)
    {
        $error = Core::make('helper/validation/error');
        $requiredImage = trim($args['fID']);
        if(empty($requiredImage)){
            $error->add(t('An image must be selected.'));
        }
        return $error;
    }
}