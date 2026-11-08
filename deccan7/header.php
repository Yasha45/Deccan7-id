<!doctype html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#main"><?php esc_html_e( 'Skip to content', 'deccan7' ); ?></a>

<header class="d7-header" id="top">
	<div class="d7-wrap d7-header__in">
		<?php deccan7_logo(); ?>
		<button class="d7-burger" aria-expanded="false" aria-controls="d7-nav" aria-label="<?php esc_attr_e( 'Toggle menu', 'deccan7' ); ?>"><span></span><span></span><span></span></button>
		<nav class="d7-nav" id="d7-nav" aria-label="<?php esc_attr_e( 'Primary', 'deccan7' ); ?>">
			<?php
			wp_nav_menu( array(
				'theme_location' => 'primary',
				'container'      => false,
				'menu_class'     => 'd7-menu',
				'fallback_cb'    => 'deccan7_fallback_menu',
			) );
			?>
			<a class="d7-btn d7-btn--gold d7-nav__cta" href="#join"><?php esc_html_e( 'Book a Free Trial', 'deccan7' ); ?></a>
		</nav>
	</div>
</header>
<main id="main">
