<?php
/**
 * Creates the academy pages, menus and front-page setting on theme activation.
 * Idempotent: existing pages (matched by slug) are never overwritten.
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }

/** Wrap raw HTML in a core/html block so the theme's CSS classes are kept. */
function deccan7_html_block( $html ) {
	return "<!-- wp:html -->\n" . $html . "\n<!-- /wp:html -->";
}

function deccan7_cards_html( array $items ) {
	$o = '<div class="d7-cards3">';
	foreach ( $items as $i ) {
		$o .= '<div class="d7-step"><span class="d7-step__i">' . esc_html( $i[0] ) . '</span><span class="d7-tag">' . esc_html( $i[1] ) . '</span><strong>' . esc_html( $i[2] ) . '</strong><p>' . esc_html( $i[3] ) . '</p></div>';
	}
	return deccan7_html_block( $o . '</div>' );
}

function deccan7_programs_table_html() {
	$o = '<div class="d7-tablewrap"><table class="d7-table"><thead><tr><th>Program</th><th>Sport</th><th>Age Group</th><th>Training</th><th>Monthly Fee</th></tr></thead><tbody>';
	foreach ( deccan7_programs() as $p ) {
		$o .= '<tr><td>' . esc_html( $p[0] ) . '</td><td>' . esc_html( $p[1] ) . '</td><td>' . esc_html( $p[2] ) . '</td><td>' . esc_html( $p[3] ) . '</td><td>' . esc_html( $p[4] ) . '</td></tr>';
	}
	return deccan7_html_block( $o . '</tbody></table></div>' );
}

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
		'programs' => array( 'Programs', $p( 'Structured coaching in popular sports, with batches grouped by age and skill level. Fees shown are sample values.' )
			. deccan7_programs_table_html() . $btn ),
		'coaches' => array( 'Coaches', $p( 'Our coaches are certified, experienced and committed to every student’s progress.' )
			. deccan7_cards_html( array(
				array( '🏏', 'Cricket', 'Coach Name', 'Head coach with 10+ years of experience. Profile to be added.' ),
				array( '⚽', 'Football', 'Coach Name', 'Head coach with youth-league experience. Profile to be added.' ),
				array( '🏸', 'Badminton', 'Coach Name', 'Head coach and former state-level player. Profile to be added.' ),
			) )
			. $h( 'Our coaching approach' ) . $li( array( 'Technique first, then speed and power', 'Age-appropriate drills and workloads', 'Regular assessments and parent feedback', 'First-aid trained support staff' ) ) ),
		'facilities' => array( 'Facilities', $p( 'Train in a safe, modern environment built for young athletes.' )
			. deccan7_cards_html( array(
				array( '🏏', 'Cricket', 'Turf and Matting Nets', 'Net lanes with bowling machines and match pitch.' ),
				array( '⚽', 'Football', 'Floodlit Ground', 'Full-size ground for evening sessions.' ),
				array( '🏸', 'Badminton', 'Indoor Courts', 'International-standard wooden courts.' ),
				array( '🏀', 'Basketball', 'Indoor Court', 'Full-size court for training and games.' ),
				array( '🏊', 'Swimming', 'Supervised Pool', 'Lifeguard-supervised pool for all levels.' ),
				array( '💪', 'Fitness', 'Conditioning Gym', 'Strength and recovery area for athletes.' ),
			) ) ),
		'admissions' => array( 'Admissions', $p( 'Joining Deccan7 takes three simple steps.' )
			. deccan7_cards_html( array(
				array( '📞', 'Connect', 'Contact Our Team', 'Call or message us with your child’s age and favourite sport' ),
				array( '⚡', 'Try', 'Attend a Free Trial', 'Join a trial session and meet your coach, no commitment' ),
				array( '🏃', 'Start', 'Enrol & Start Training', 'Pick a batch, complete admission and begin training' ),
			) )
			. $h( 'Current offers' ) . $li( array( 'Admission offer: 15% off + free kit on annual enrolment', 'Sibling offer: 10% off for the second child', 'Multi-sport offer: add a second sport at 30% off' ) ) . $btn ),
		'about-us' => array( 'About Us', $p( 'Deccan7 Sports Academy helps young athletes play, improve and compete in a supportive environment.' )
			. $h( 'Our mission' ) . $p( 'To build confident players and good people through quality coaching, fitness and sportsmanship.' )
			. deccan7_cards_html( array(
				array( '🎓', 'Coaches', 'Certified Coaches', 'Experienced, certified and patient with every age group.' ),
				array( '🏟️', 'Facilities', 'Modern Facilities', 'Grounds, courts and a conditioning gym.' ),
				array( '🛡️', 'Safety', 'Safe Sessions', 'Supervised training with first-aid trained staff.' ),
			) ) ),
		'contact-us' => array( 'Contact Us', $p( 'Reach out to book a free trial or ask about admissions.' )
			. $li( array( '<strong>Phone:</strong> to be added', '<strong>Email:</strong> to be added', '<strong>Address:</strong> to be added', '<strong>Hours:</strong> to be added' ) )
			. $h( 'Send us a message' ) . "<!-- wp:shortcode -->\n[deccan7_contact_form]\n<!-- /wp:shortcode -->" ),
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
	$home_content = '';
	foreach ( deccan7_home_sections() as $section ) {
		$home_content .= deccan7_html_block( $section ) . "\n\n";
	}
	$home = get_page_by_path( 'home' );
	if ( $home ) {
		$home_id = $home->ID;
		if ( '' === trim( $home->post_content ) ) {
			wp_update_post( array( 'ID' => $home_id, 'post_content' => $home_content ) );
		}
	} else {
		$home_id = wp_insert_post( array( 'post_type' => 'page', 'post_status' => 'publish', 'post_name' => 'home', 'post_title' => 'Home', 'post_content' => $home_content ) );
	}
	// Footer text lives in Site Text > Footer (exported with all content).
	if ( ! get_posts( array( 'post_type' => 'd7_snippet', 'name' => 'footer', 'posts_per_page' => 1, 'post_status' => 'any' ) ) ) {
		wp_insert_post( array( 'post_type' => 'd7_snippet', 'post_status' => 'publish', 'post_name' => 'footer', 'post_title' => 'Footer', 'post_content' => deccan7_html_block( deccan7_default_footer_html() ) ) );
	}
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
