<?php

class Colors
{
    private $foreground_colors = array();
    private $background_colors = array();

    public function __construct()
    {
        // Set up shell colors
        $this->foreground_colors['black']        = '0;30';
        $this->foreground_colors['dark_gray']    = '1;30';
        $this->foreground_colors['blue']         = '0;34';
        $this->foreground_colors['light_blue']   = '1;34';
        $this->foreground_colors['green']        = '0;32';
        $this->foreground_colors['light_green']  = '1;32';
        $this->foreground_colors['cyan']         = '0;36';
        $this->foreground_colors['light_cyan']   = '1;36';
        $this->foreground_colors['red']          = '0;31';
        $this->foreground_colors['light_red']    = '1;31';
        $this->foreground_colors['purple']       = '0;35';
        $this->foreground_colors['light_purple'] = '1;35';
        $this->foreground_colors['brown']        = '0;33';
        $this->foreground_colors['yellow']       = '1;33';
        $this->foreground_colors['light_gray']   = '0;37';
        $this->foreground_colors['white']        = '1;37';

        $this->background_colors['black']      = '40';
        $this->background_colors['red']        = '41';
        $this->background_colors['green']      = '42';
        $this->background_colors['yellow']     = '43';
        $this->background_colors['blue']       = '44';
        $this->background_colors['magenta']    = '45';
        $this->background_colors['cyan']       = '46';
        $this->background_colors['light_gray'] = '47';
    }

    // Returns colored string
    public function getColoredString($string, $foreground_color = null, $background_color = null)
    {
        $colored_string = "";

        // Check if given foreground color found
        if (isset($this->foreground_colors[$foreground_color])) {
            $colored_string .= "\033[" . $this->foreground_colors[$foreground_color] . "m";
        }
        // Check if given background color found
        if (isset($this->background_colors[$background_color])) {
            $colored_string .= "\033[" . $this->background_colors[$background_color] . "m";
        }

        // Add string and end coloring
        $colored_string .= $string . "\033[0m";

        return $colored_string;
    }

    // Returns all foreground color names
    public function getForegroundColors()
    {
        return array_keys($this->foreground_colors);
    }

    // Returns all background color names
    public function getBackgroundColors()
    {
        return array_keys($this->background_colors);
    }
}
function echoC($message)
{
    $colors = new Colors();
    $colors->getColoredString($message, "red", "green") . "\n";
}

$colors = new Colors();
if (count($argv) == 1) {
    echo "El sitio estará en productivo (p), en stage (s) o en dev (d): ";
    $handle    = fopen("php://stdin", "r");
    $namespace = trim(fgets($handle));


    echo "Dominio del país del sitio [ejemplo: co,pe,ec,mx,do,gl,pa]: ";
    $handle       = fopen("php://stdin", "r");
    $site_country = trim(fgets($handle));
    echo "Nombre corto del sitio [ejemplo: cervecerianacional]: ";
    $handle          = fopen("php://stdin", "r");
    $site_short_name = trim(fgets($handle));
   	echo "URL del sitio (sin www): ";
	$handle   = fopen("php://stdin", "r");
	$site_url = trim(fgets($handle));
	
	if ($namespace == "p"){
		$site_campaign = "main";
	}else if($namespace == "s"){
		$site_campaign = "stage";
	}else{
		$site_campaign = "dev";
	}
	
	if ($site_campaign=="main"){	
		echo "Redireccionar de naked a www? 1 para si, 2 para no: ";
		$handle       = fopen("php://stdin", "r");
		$www_redirect = trim(fgets($handle));
		$ssl_redirect = "true";
	} else {
		$www_redirect = 2;
	}
	
	echo "Tamaño del sitio [ejemplo: xl, l, m, s, xs]: ";
	$handle        = fopen("php://stdin", "r");
    $size = trim(fgets($handle));
	
} else {
    $namespace       = $argv[1];
    $site_country    = $argv[2];
    $site_short_name = $argv[3];
    $site_campaign   = $argv[4];
    $site_url        = $argv[5];
    $www_redirect    = $argv[6];
	$size			 = $argv[7];

}
$namespace    = ($namespace == "p") ? "dpfb-prod" : "dpfb-prod";
$www_redirect = ($www_redirect == 1) ? "true" : "false";
$site_full_name = $site_country . "_" . $site_short_name . "_" . $site_campaign;
if($www_redirect=="true"){
    $site_url = "www.".$site_url;
}
if($site_campaign!="main"){
	$site_url = $site_short_name.$site_campaign.'.52.248.91.44.nip.io';
	$ssl_redirect = "false";
}
$site_name = $site_country . $site_short_name . $site_campaign;
$template  = file_get_contents('pod_template.yaml');
$template  = str_replace("{{site_name}}", $site_name, $template);
$template  = str_replace("{{site_full_name}}", $site_full_name, $template);
$template  = str_replace("{{site_url}}", $site_url, $template);
$template  = str_replace("{{www_redirect}}", $www_redirect, $template);
$template  = str_replace("{{ssl_redirect}}", $ssl_redirect, $template);
$template  = str_replace("{{namespace}}", $namespace, $template);
$template  = str_replace("{{size}}", $size, $template);

file_put_contents("deployment.yaml", $template);
echoc("Archivo Generado.");

$exec = popen('docker build -t ' . $site_full_name . " .", "r");

# echo "Async Code Test";
ob_start();
while ($output = fgets($exec, 2048)) {
    echo "$output \n";
    try {
        ob_flush();
    } catch (Exception $e) {

    }
    flush();
}

pclose($exec);
echo $colors->getColoredString("Imagen Construida .", "red", "green") . "\n";

///////////////////////////////////
$exec = popen('docker tag ' . $site_full_name . ' digitalproductsregistry.azurecr.io/sites/' . $site_full_name, "r");
ob_start();
while ($output = fgets($exec, 2048)) {
    echo "$output \n";
    try {
        ob_flush();
    } catch (Exception $e) {

    }
    flush();
}

pclose($exec);
////////////////////////
echo $colors->getColoredString("Enviando al servidor .", "red", "green");
$exec = popen('docker push digitalproductsregistry.azurecr.io/sites/' . $site_full_name, "r");
ob_start();
while ($output = fgets($exec, 2048)) {
    echo ".";
    try {
        ob_flush();
    } catch (Exception $e) {

    }

    flush();
}
echo ". \n";
pclose($exec);

echo $colors->getColoredString("Imagen enviada al repo .", "red", "green") . "\n";

$exec = popen('kubectl apply -f deployment.yaml', "r");
ob_start();
while ($output = fgets($exec, 2048)) {
    echo "$output \n";
    try {
        ob_flush();
    } catch (Exception $e) {

    }
    flush();
}

pclose($exec);

echo $colors->getColoredString("Contenedor Creado .", "red", "green") . "\n";
