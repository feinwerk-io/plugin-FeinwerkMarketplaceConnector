<?php

namespace Piwik\Plugins\FeinwerkMarketplaceConnector;

use Piwik\Plugin\Manager;
use Piwik\Plugins\CorePluginsAdmin\PluginInstaller;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\ArtifactVerifier;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\Dto\DownloadedArtifact;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\Exceptions\MarketplaceException;
use Piwik\Plugins\FeinwerkMarketplaceConnector\Core\ZipFiles;

class PluginInstallerBridge
{
    public function __construct(private readonly ArtifactVerifier $verifier = new ArtifactVerifier()) {}

    /**
     * Verify the downloaded artifact, then unpack + install (+ activate unless $activate is false) it via
     * Matomo's own installer (the same path the native Marketplace uses). With $slug (and $version) the ZIP must be
     * exactly that plugin (and version): Matomo installs into the folder the ZIP's plugin.json names and replaces it
     * first, so a wrong download must not reach another plugin's folder.
     *
     * @return string the installed plugin name
     */
    public function install(DownloadedArtifact $artifact, bool $activate = true, ?string $slug = null, ?string $version = null): string
    {
        if (MatomoForWordPress::detected()) {
            throw new MarketplaceException('This Matomo runs in Matomo for WordPress: plugins are installed and updated in WordPress.');
        }
        $this->verifier->verify($artifact->bytes, $artifact->sha256);
        $tmp = self::tmpDir();
        // Without PHP's zip extension the check is left to Matomo's installer (it unpacks with PclZip).
        if ($slug !== null && ZipFiles::available()) {
            $manifest = ZipFiles::manifest($artifact->bytes, $tmp);
            // the store accepts a version written "v5.2.0" in plugin.json
            $same = static fn (string $a, string $b): bool => ltrim($a, 'vV') === ltrim($b, 'vV');
            if ($manifest === null || $manifest['name'] !== $slug || ($version !== null && ! $same($manifest['version'], $version))) {
                throw new MarketplaceException(sprintf('The download is not %s%s but %s; nothing was installed.', $slug,
                    $version !== null ? ' '.$version : '', $manifest === null ? 'a plugin without a valid plugin.json' : $manifest['name'].' '.$manifest['version']));
            }
            // Matomo copies every top-level folder of the ZIP into plugins/: only the plugin's own may be there
            $top = ZipFiles::topLevel($artifact->bytes, $tmp);
            if ($top !== [$slug]) {
                throw new MarketplaceException(sprintf('The download of %s holds more than its own folder (%s); nothing was installed.', $slug, implode(', ', $top)));
            }
        }

        // Matomo's installer removes the file afterwards, whatever happens.
        $zipPath = @tempnam($tmp ?? sys_get_temp_dir(), 'fwmc_');
        if ($zipPath === false || @file_put_contents($zipPath, $artifact->bytes) === false) {
            throw new MarketplaceException('Could not write the downloaded plugin to a temporary file.');
        }

        try {
            $installer = new PluginInstaller();
            $metadata = $installer->installOrUpdatePluginFromFile($zipPath);
            $pluginName = $metadata->name;
            InstallWatch::remember($pluginName);

            if ($activate) {
                Manager::getInstance()->activatePlugin($pluginName);
            }

            return $pluginName;
        } finally {
            @unlink($zipPath);
        }
    }

    /** Matomo's own tmp folder, or null. */
    private static function tmpDir(): ?string
    {
        try {
            $dir = \Piwik\Container\StaticContainer::get('path.tmp');

            return is_string($dir) && $dir !== '' && is_dir($dir) && is_writable($dir) ? $dir : null;
        } catch (\Throwable $e) {
            return null;
        }
    }
}
