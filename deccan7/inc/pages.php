<?php
/**
 * Creates the academy pages, menus and front-page setting on theme activation.
 * Idempotent: existing pages (matched by slug) are never overwritten.
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }

function deccan7_page_content() {
	$btn = '<!-- wp:buttons --><div class="wp-block-buttons"><!-- wp:button --><div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="#">Book a Free Trial</a></div><!-- /wp:button --></div><!-- /wp:buttons -->';
	$p   = function ( $t ) { return "<!-- wp:paragraph --><p>$t</p><!-- /wp:paragraph -->"; };
	$h   = function ( $t ) { return "<!-- wp:heading --><h2>$t</h2><!-- /wp:heading -->"; };
	$li  = function ( array $items ) {
		$o = '<!-- wp:list --><ul>';
		foreach ( $items as $i ) { $o .= "<li>$i</li>"; }
		return $o . '</ul><!-- /wp:list -->';
	};

	return array(
		'programs' => array( 'Programs', $p( 'Deccan7 offers structured coaching in four sports, with batches grouped by age and skill level.' )
			. $h( 'Cricket Academy' ) . $p( 'Ages 6–18, 5 days a week. Batting, bowling, fielding and match play with certified coaches.' )
			. $h( 'Football Academy' ) . $p( 'Ages 5–17, 4 days a week. Ball mastery, tactics and small-sided match play.' )
			. $h( 'Badminton Academy' ) . $p( 'Ages 6–20, 5 days a week. Footwork, strokes and court craft on wooden courts.' )
			. $h( 'Athletics &amp; Fitness' ) . $p( 'Ages 8+, 3 days a week. Running technique, strength and conditioning.' ) . $btn ),
		'coaches' => array( 'Coaches', $p( 'Our coaches are certified, experienced and committed to every student’s progress.' )
			. $h( 'Our coaching approach' ) . $li( array( 'Technique first, then speed and power', 'Age-appropriate drills and workloads', 'Regular assessments and parent feedback', 'First-aid trained support staff' ) )
			. $p( 'Coach profiles will be added here. Update this page from Pages &gt; Coaches.' ) ),
		'facilities' => array( 'Facilities', $p( 'Train in a safe, modern environment built for young athletes.' )
			. $li( array( 'Turf and matting cricket nets', 'Football ground with floodlights', 'Indoor badminton courts', 'Conditioning gym and recovery area', 'Parents’ gallery and changing rooms' ) ) ),
		'admissions' => array( 'Admissions', $p( 'Joining Deccan7 takes three simple steps.' )
			. $li( array( '<strong>Connect:</strong> contact our team with your sport and age group.', '<strong>Try:</strong> attend a free trial session and meet your coach.', '<strong>Start:</strong> choose a batch, complete admission and begin training.' ) )
			. $h( 'Current offers' ) . $li( array( 'Early Bird: 15% off + free kit on annual enrolment', 'Sibling offer: 10% off for the second child', 'Multi-sport: add a second sport at 30% off' ) ) . $btn ),
		'about-us' => array( 'About Us', $p( 'Deccan7 Sports Academy exists to help young athletes play, improve and compete in a supportive environment.' )
			. $h( 'Our mission' ) . $p( 'To build confident players and good people through quality coaching, fitness and sportsmanship.' )
			. $h( 'Why Deccan7' ) . $li( array( 'Certified coaches', 'Modern facilities', 'Safe, supervised sessions', 'A clear pathway from beginner to competitor' ) ) ),
		'contact-us' => array( 'Contact Us', $p( 'We would love to hear from you. Reach out to book a free trial or ask about admissions.' )
			. $li( array( '<strong>Phone:</strong> add your number', '<strong>Email:</strong> add your email', '<strong>Address:</strong> add your academy address', '<strong>Hours:</strong> add your timings' ) ) . $btn ),
		'privacy-policy' => array( 'Privacy Policy', $p( 'We collect only the information needed to process admissions and communicate with parents and students. We do not sell personal data. Contact us to request access to, or deletion of, your information.' ) ),
		'terms-conditions' => array( 'Terms &amp; Conditions', $p( 'By enrolling at Deccan7 you agree to follow academy rules, safety instructions and fee schedules shared at admission. Fees are non-transferable unless stated otherwise.' ) ),
		'disclaimer' => array( 'Disclaimer', $p( 'Sports activity carries an inherent risk of injury. Parents and guardians should ensure students are medically fit to participate. Program details and fees are subject to change.' ) ),
		'blog' => array( 'Blog', '' ),
	);
}

function deccan7_provision() {
	if ( get_option( 'deccan7_provisioned' ) ) { return; }

	$ids = array();
	foreach ( deccan7_page_content() as $slug => $data ) {
		$existing = get_page_by_path( $slug );
		if ( $existing ) { $ids[ $slug ] = $existing->ID; continue; }
		$ids[ $slug ] = wp_insert_post( array(
			'post_type' => 'page', 'post_status' => 'publish', 'post_name' => $slug,
			'post_title' => wp_strip_all_tags( html_entity_decode( $data[0] ) ), 'post_content' => $data[1],
		) );
	}
	$home = get_page_by_path( 'home' );
	$home_id = $home ? $home->ID : wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_name' => 'home', 'post_title' => 'Home', 'post_content' => '' ) );
	update_option( 'show_on_front', 'page' );
	update_option( 'page_on_front', $home_id );
	update_option( 'page_for_posts', $ids['blog'] );

	$make = function ( $name, array $slugs ) use ( $ids ) {
		$menu = wp_get_nav_menu_object( $name );
		if ( $menu ) { return $menu->term_id; }
		$mid = wp_create_nav_menu( $name );
		foreach ( $slugs as $s ) {
			wp_update_nav_menu_item( $mid, 0, array( 'menu-item-title' => get_the_title( $ids[ $s ] ), 'menu-item-object' => 'page', 'menu-item-object-id' => $ids[ $s ], 'menu-item-type' => 'post_type', 'menu-item-status' => 'publish' ) );
		}
		return $mid;
	};
	$locations = get_theme_mod( 'nav_menu_locations', array() );
	$locations['primary'] = $make( 'Deccan7 Primary', array( 'programs', 'coaches', 'facilities', 'admissions', 'about-us', 'contact-us' ) );
	$locations['footer']  = $make( 'Deccan7 Footer', array( 'privacy-policy', 'terms-conditions', 'disclaimer', 'blog' ) );
	set_theme_mod( 'nav_menu_locations', $locations );

	update_option( 'deccan7_provisioned', 1 );
}
add_action( 'after_switch_theme', 'deccan7_provision' );
