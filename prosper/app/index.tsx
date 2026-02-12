import { Redirect } from "expo-router";

export default function Index() {
    //  May not work without {}
    return <Redirect href="/(tabs)" /> ;
}