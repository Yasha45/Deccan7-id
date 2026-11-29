<?php
/**
 * "Site Text" items (footer) so text lives in the database: editable in wp-admin
 * and included in Tools > Export > All content.
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }

function deccan7_register_snippets() {
	register_post_type( 'd7_snippet', array(
		'labels'              => array(
			'name'          => __( 'Site Text', 'deccan7' ),
			'singular_name' => __( 'Site Text', 'deccan7' ),
			'edit_item'     => __( 'Edit Site Text', 'deccan7' ),
		),
		'public'              => false,
		'show_ui'             => true,
		'show_in_menu'        => true,
		'show_in_rest'        => true,
		'menu_position'       => 21,
		'menu_icon'           => 'dashicons-editor-alignleft',
		'supports'            => array( 'title', 'editor' ),
		'can_export'          => true,
		'exclude_from_search' => true,
		'publicly_queryable'  => false,
		'has_archive'         => false,
		'rewrite'             => false,
	) );
}
add_action( 'init', 'deccan7_register_snippets' );

/** [deccan7_year] current year. */
add_shortcode( 'deccan7_year', function () { return esc_html( gmdate( 'Y' ) ); } );

/** [deccan7_subscribe] Jetpack email signup when available, else a Contact Us button. */
add_shortcode( 'deccan7_subscribe', function () {
	if ( shortcode_exists( 'jetpack_subscription_form' ) ) {
		return do_shortcode( '[jetpack_subscription_form show_subscribers_total="false" submit_button_text="Submit"]' );
	}
	return '<a class="d7-btn d7-btn--yellow d7-btn--sm" href="' . esc_url( home_url( '/contact-us/' ) ) . '">' . esc_html__( 'Contact Us', 'deccan7' ) . '</a>';
} );

/** Default footer markup (also stored in the Footer Site Text item on activation). */
function deccan7_default_footer_html() {
	$u = function ( $slug ) { return esc_url( home_url( '/' . $slug . '/' ) ); };
	ob_start();
	?>
<div class="d7-wrap d7-footer__grid">
	<div class="d7-footer__about">
		<p>Deccan7 is a sports academy for young athletes. Certified coaches, structured programs and modern facilities for cricket, football, badminton and more.</p>
	</div>
	<div>
		<h3>Company</h3>
		<ul class="d7-footer__list">
			<li><a href="<?php echo $u( 'about-us' ); // phpcs:ignore ?>">About Us</a></li>
			<li><a href="<?php echo $u( 'contact-us' ); // phpcs:ignore ?>">Contact Us</a></li>
			<li><a href="<?php echo $u( 'blog' ); // phpcs:ignore ?>">Blog</a></li>
		</ul>
	</div>
	<div>
		<h3>Legal</h3>
		<ul class="d7-footer__list">
			<li><a href="<?php echo $u( 'disclaimer' ); // phpcs:ignore ?>">Disclaimer</a></li>
			<li><a href="<?php echo $u( 'privacy-policy' ); // phpcs:ignore ?>">Privacy</a></li>
			<li><a href="<?php echo $u( 'terms-conditions' ); // phpcs:ignore ?>">Terms</a></li>
		</ul>
	</div>
	<div>
		<h3>Stay Updated With Us</h3>
		<p class="d7-footer__news">Get news on new batches, tournaments and admission offers.</p>
		[deccan7_subscribe]
	</div>
</div>
<div class="d7-wrap d7-footer__bar">
	<span>&copy; [deccan7_year] Deccan7. All rights reserved.</span>
	<span class="d7-social"><a href="#">X</a><a href="#">Facebook</a><a href="#">YouTube</a><a href="#">Instagram</a></span>
</div>
	<?php
	return ob_get_clean();
}

/** Footer inner HTML: the "Footer" Site Text item if present, else the default. */
function deccan7_footer_html() {
	$items = get_posts( array(
		'post_type'      => 'd7_snippet',
		'name'           => 'footer',
		'posts_per_page' => 1,
		'post_status'    => 'publish',
	) );
	$html = ( $items && '' !== trim( $items[0]->post_content ) ) ? $items[0]->post_content : deccan7_default_footer_html();
	return do_shortcode( do_blocks( $html ) );
}
