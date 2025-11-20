import React from "react";
import {StyleSheet, Text, View, SectionList, Image, ToastAndroid,TouchableOpacity,Button} from 'react-native';

const datasource = [
    {
        data: [
            { key: "Charmander",pic:"https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_4.png" },
            { key: "Charmeleon",pic:"https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_5.png"},
            { key: "Charizard EX",pic:"https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_6.png" },
        ],
        title: "🔥FIRE",
        bgcolor: "orange",
        fontcolor: "red",
    },
    {
        data: [
            { key: "Squirtle",pic:"https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_7.png" },
            { key: "Wartortle",pic:"https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_8.png"},
            { key: "Blastoise EX",pic:"https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_9.png" },
        ],
        title: "💧WATER",
        bgcolor: "#5DADE2",
        fontcolor: "blue",
    },
    {
        data: [
            { key: "Pikachu",pic:"https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_25.png" },
            { key: "Raichu",pic:"https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_26.png"},
        ],
        title: "⚡ ELECTRIC",
        bgcolor: "#FFD700",
        fontcolor: "yellow",
    },
];

const handler = () => {
    ToastAndroid.show('A pikachu appeared nearby !', ToastAndroid.SHORT);
}

const renderItem = ({ item }) => {
    return (
        <TouchableOpacity style={styles.opacityStyle} onPress={handler}>
            <View style={{ margin: 10, flexDirection: 'row' }}>
                <Text style={styles.textStyle}>{item.key}</Text>
                <Image source={{ uri: item.pic }} style={styles.image} />
            </View>
        </TouchableOpacity>
    );
};

const sectionHeader = ({ section: { title, bgcolor, fontcolor } }) => {
    return (
        <View style={[styles.headerContainer, { backgroundColor: bgcolor }]}>
            <Text style={[styles.headerText, { color: fontcolor }]}>{title}</Text>
        </View>
    )};

const MyApp = () => {
    return (
        <View>
            <View style={styles.buttonContainer}>
            <Button title="ADD POKEMON" color="#007BFF" onPress={() => {}} />
            </View>
            <View style={styles.list}>
                <SectionList
                    renderSectionHeader={sectionHeader}
                    sections={datasource}
                    renderItem={renderItem}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    textStyle: {
        flex: 1,
        fontSize: 20,
        margin:40,
        textAlign: 'center-left',
        fontWeight: 'bold',
    },
    opacityStyle: {
        borderWidth: 1,
    },
    headerContainer: {

        width: "100%",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
    },
    headerText: {
        fontSize:25,
        fontWeight: "bold",
    },
    image: {
        borderWidth: 0,
        width: 150,
        height: 200,

    },
    buttonContainer: {
        padding:15,
        borderWidth:1,
        height:105,
        justifyContent: 'flex-end',
    },
    list :{
        width: "90%",
        marginHorizontal: 20,
        borderWidth: 1,
        margin:20,
        backgroundColor: '#E6E6FA'
    }

});
export default MyApp;