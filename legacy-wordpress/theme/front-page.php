<?php
/**
 * Front page: Deccan7 Sports Academy. All links are "#" (URL null for now).
 * The sections live in the Home page content (Pages > Home) so text can be edited
 * and exported. If that content is empty, the built-in sections are used.
 */
get_header();

$d7_content = '';
while ( have_posts() ) {
	the_post();
	$d7_content = get_the_content();
}

if ( '' !== trim( $d7_content ) ) {
	the_content();
} else {
	echo implode( "\n", deccan7_home_sections() ); // phpcs:ignore WordPress.Security.EscapeOutput
}

get_footer();
