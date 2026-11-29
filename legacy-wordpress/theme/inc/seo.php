<?php
/**
 * Lightweight SEO: titles, meta descriptions, Open Graph/Twitter, JSON-LD.
 * Steps aside if a dedicated SEO plugin is active.
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }

function deccan7_seo_plugin_active() {
	return defined( 'WPSEO_VERSION' ) || defined( 'RANK_MATH_VERSION' ) || defined( 'AIOSEO_VERSION' ) || class_exists( 'Jetpack_SEO' );
}

function deccan7_seo_map() {
	return array(
		'home'       => array( 'Deccan7 Sports Academy | Cricket, Football & Badminton Coaching', 'Deccan7 Sports Academy offers certified coaching in cricket, football, badminton and athletics for ages 5+. Book a free trial session today.' ),
		'programs'   => array( 'Sports Programs: Cricket, Football, Badminton', 'Explore Deccan7 sports programs: cricket, football, badminton and athletics coaching for ages 5+, with fees, schedules and a free trial.' ),
		'coaches'    => array( 'Certified Sports Coaches', 'Meet the certified coaches at Deccan7 and see how we train young athletes with technique-first coaching.' ),
		'facilities' => array( 'Sports Facilities', 'Cricket nets, football ground, badminton courts and a conditioning gym: see the facilities at Deccan7.' ),
		'admissions' => array( 'Admissions & Free Trial', 'Join Deccan7 in three simple steps: connect, try a free session and enrol. See current admission offers.' ),
		'about-us'   => array( 'About Deccan7 Sports Academy', 'Learn about Deccan7 Sports Academy: our mission, certified coaches and approach to developing young athletes.' ),
		'contact-us' => array( 'Contact Us', 'Contact Deccan7 Sports Academy to book a free trial or ask about admissions.' ),
	);
}

function deccan7_seo_key() {
	if ( is_front_page() ) { return 'home'; }
	if ( is_page() ) { return get_post_field( 'post_name', get_queried_object_id() ); }
	return '';
}

function deccan7_seo_title( $parts ) {
	if ( deccan7_seo_plugin_active() ) { return $parts; }
	$map = deccan7_seo_map();
	$key = deccan7_seo_key();
	if ( $key && isset( $map[ $key ] ) ) {
		if ( 'home' === $key ) {
			return array( 'title' => $map[ $key ][0] );
		}
		return array( 'title' => $map[ $key ][0], 'site' => get_bloginfo( 'name' ) );
	}
	return $parts;
}
add_filter( 'document_title_parts', 'deccan7_seo_title' );

function deccan7_seo_head() {
	if ( deccan7_seo_plugin_active() ) { return; }
	$map  = deccan7_seo_map();
	$key  = deccan7_seo_key();
	$desc = ( $key && isset( $map[ $key ] ) ) ? $map[ $key ][1] : get_bloginfo( 'description' );
	$url  = is_singular() ? get_permalink() : home_url( '/' );
	$img  = get_template_directory_uri() . '/assets/img/og.jpg';
	$name = get_bloginfo( 'name' );
	if ( $desc ) {
		echo '<meta name="description" content="' . esc_attr( $desc ) . '">' . "\n";
	}
	echo '<meta property="og:type" content="website">' . "\n";
	echo '<meta property="og:site_name" content="' . esc_attr( $name ) . '">' . "\n";
	echo '<meta property="og:title" content="' . esc_attr( wp_get_document_title() ) . '">' . "\n";
	if ( $desc ) { echo '<meta property="og:description" content="' . esc_attr( $desc ) . '">' . "\n"; }
	echo '<meta property="og:url" content="' . esc_url( $url ) . '">' . "\n";
	echo '<meta property="og:locale" content="en_IN">' . "\n";
	echo '<meta property="og:image" content="' . esc_url( $img ) . '">' . "\n";
	echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
	echo '<meta name="twitter:image" content="' . esc_url( $img ) . '">' . "\n";

	if ( is_front_page() ) {
		$schema = array(
			'@context' => 'https://schema.org',
			'@graph'   => array(
				array( '@type' => 'WebSite', 'name' => $name, 'url' => home_url( '/' ) ),
				array(
					'@type'       => 'SportsActivityLocation',
					'name'        => $name,
					'url'         => home_url( '/' ),
					'logo'        => get_template_directory_uri() . '/assets/img/logo-square.png',
					'image'       => $img,
					'description' => $desc,
					'sport'       => array( 'Cricket', 'Football', 'Badminton', 'Athletics' ),
				),
			),
		);
		echo '<script type="application/ld+json">' . wp_json_encode( $schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . '</script>' . "\n";
	}
}
add_action( 'wp_head', 'deccan7_seo_head', 3 );
