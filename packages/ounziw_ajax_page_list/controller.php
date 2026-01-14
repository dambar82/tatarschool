<?php 
namespace Concrete\Package\OunziwAjaxPageList;

defined('C5_EXECUTE') or die(_("Access Denied."));

class Controller extends \Concrete\Core\Package\Package
{

    protected $pkgHandle = 'ounziw_ajax_page_list';
    protected $appVersionRequired = '5.7.3.1';
    protected $pkgVersion = '0.9';

    public function getPackageDescription()
    {
        return t("Adds a jQuery which enables ajax paging for Page List Block");
    }

    public function getPackageName()
    {
        return t("Ajax Page List");
    }

}