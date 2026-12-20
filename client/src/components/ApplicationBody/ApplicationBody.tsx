import type { ComponentType } from "react";
import { Me, PageProps, PageType } from "../../types";
import styles from "./ApplicationBody.module.css";
import Overview from "../Overview/Overview";

type ApplicationBodyProps = {
	currentPage: PageType,
	me: Me
};

const componentMapping: Record<PageType, ComponentType<PageProps>> = {
	'overview': Overview,
	'skills': Overview,
	'industry': Overview,
	'fittings': Overview,
	'assets': Overview,
	'wallet': Overview,
	'contracts': Overview,
	'market': Overview,
	'mail': Overview,
};

function ApplicationBody({ currentPage, me }: ApplicationBodyProps) {
	const PageComponent = componentMapping[currentPage];
	return (
		<div className={styles.applicationBody}>
			<PageComponent me={me} />
		</div>
	)
}

export default ApplicationBody;