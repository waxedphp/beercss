<?php
namespace Waxedphp\Beercss;

class Setter extends \Waxedphp\Waxedphp\Php\Setters\AbstractSetter {

  /**
   * @var array<mixed> $setup
   */
  private array $setup = [
  ];

  /**
   * allowed options
   *
   * @var array<mixed> $_allowedOptions
   */
  protected array $_allowedOptions = [
    'mode', 'theme', 'changeTopUrl'
  ];

  protected string $changeTopUrl = '';

  function setMode($mode) {
    $this->setup['mode'] = $mode;
    return $this;
  }

  function setTheme($theme) {
    $this->setup['theme'] = $theme;
    return $this;
  }

  function changeTopUrl(string $url) {
    $this->changeTopUrl = $url;
    return $this;
  }

  /**
  * value
  *
  * @param mixed $value
  * @return array<mixed>
  */
  public function value(mixed $value = null): array {
    $a = [];
    $a = array_merge($a, $this->setup);
    $b = $this->getArrayOfAllowedOptions();
    if (!empty($b)) {
      $a['config'] = $b;
    };
    if ($this->changeTopUrl) {
      $a['changeTopUrl'] = $this->changeTopUrl;
    };
    if (!is_null($value)) {
      $a['value'] = $value;
    };
    return $a;
  }

}
