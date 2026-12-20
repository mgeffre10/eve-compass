import { PageProps } from "../../types";
import ProfileSidebar from "./ProfileSidebar/ProfileSidebar";

function Overview({ me }: PageProps) {
	return (
		<div>
			<ProfileSidebar me={me} />
		</div>
	);
}

export default Overview;
