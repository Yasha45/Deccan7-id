<?php
/**
 * Deccan7 theme setup.
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }

define( 'DECCAN7_VERSION', '1.1.0' );

function deccan7_setup() {
	load_theme_textdomain( 'deccan7', get_template_directory() . '/languages' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'custom-logo', array( 'height' => 76, 'width' => 250, 'flex-width' => true, 'flex-height' => true ) );
	register_nav_menus( array(
		'primary' => __( 'Primary Menu', 'deccan7' ),
		'footer'  => __( 'Footer Menu', 'deccan7' ),
	) );
}
add_action( 'after_setup_theme', 'deccan7_setup' );

function deccan7_assets() {
	wp_enqueue_style( 'deccan7-fonts', 'https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Roboto:wght@400;500;700&family=Inter:wght@400;500;600;700&family=Montserrat:wght@700&family=DM+Sans:wght@400;500&display=swap', array(), null );
	wp_enqueue_style( 'deccan7-presets', get_template_directory_uri() . '/assets/css/wp-presets.css', array(), DECCAN7_VERSION );
	wp_enqueue_style( 'deccan7-style', get_template_directory_uri() . '/assets/css/main.css', array( 'deccan7-presets' ), DECCAN7_VERSION );
	wp_enqueue_script( 'deccan7-main', get_template_directory_uri() . '/assets/js/main.js', array(), DECCAN7_VERSION, true );
}
add_action( 'wp_enqueue_scripts', 'deccan7_assets' );

/* Favicon + social image fallbacks. */
function deccan7_head() {
	$img = get_template_directory_uri() . '/assets/img/';
	echo '<link rel="icon" type="image/png" href="' . esc_url( $img . 'favicon.png' ) . '">' . "\n";
	echo '<meta name="theme-color" content="#002266">' . "\n";
}
add_action( 'wp_head', 'deccan7_head', 5 );

/* Brand logo: Customizer logo if set, otherwise bundled logo. */
function deccan7_logo() {
	if ( has_custom_logo() ) {
		the_custom_logo();
		return;
	}
	printf(
		'<a class="d7-logo" href="%s" rel="home"><img src="%s" alt="%s" width="241" height="76"></a>',
		esc_url( home_url( '/' ) ),
		esc_url( get_template_directory_uri() . '/assets/img/logo.png' ),
		esc_attr( get_bloginfo( 'name' ) )
	);
}

/* Menu fallback so the nav renders before a menu is assigned. URLs are intentionally empty ("#"). */
function deccan7_fallback_menu() {
	$items = array( 'Programs', 'Coaches', 'Facilities', 'Admissions' );
	echo '<ul class="d7-menu">';
	foreach ( $items as $i ) {
		echo '<li><a href="#">' . esc_html( $i ) . '</a></li>';
	}
	echo '</ul>';
}
require_once get_template_directory() . '/inc/pages.php';
require_once get_template_directory() . '/inc/seo.php';
require_once get_template_directory() . '/inc/data.php';
require_once get_template_directory() . '/inc/contact.php';
require_once get_template_directory() . '/inc/home.php';
require_once get_template_directory() . '/inc/snippets.php';
