import { FlatList, Modal, Platform, TouchableOpacity, View } from "react-native";
import { DropdownListProps, IOption } from "./Dropdown.types";
import { Option } from "./Options";
import { Div } from "../../basic";
import NoResults from "./NoResults";

export const DropdownList = <T,>({
  dropdownDimensions,
  options,
  renderItem,
  isVisible,
  hideList,
  onSelectOption,
  selected,
  maxHeight = 300,
}: DropdownListProps<T>) => {
  const item = renderItem
    ? renderItem
    : ({ item, index }: { item: IOption<T>; index: number }): React.ReactElement<any, any> => (
        <Option option={item} onSelectOption={onSelectOption} />
      );
  return (
    <Modal visible={isVisible} transparent animationType="none">
      <TouchableOpacity
        activeOpacity={1}
        style={{ flex: 1 }}
        onPress={() => {
          hideList();
        }}
      >
        <View
          style={{
            position: "absolute",
            backgroundColor: "white",
            borderRadius: 8,
            marginTop: 4,
            padding: 8,
            shadowColor: "#000000",
            shadowRadius: 4,
            maxHeight,
            shadowOffset: { height: 4, width: 4 },
            shadowOpacity: 0.5,
            alignSelf: "flex-start",
            top: dropdownDimensions.top - (Platform.OS === "android" ? 24 : 0),
            left: dropdownDimensions.left,
            width: dropdownDimensions.width,
            elevation: 4,
          }}
        >
          <FlatList
            keyboardShouldPersistTaps="always"
            data={options.filter((option) => option.value !== selected?.value)}
            renderItem={item as any}
            keyExtractor={(item, index) => index.toString()}
            ItemSeparatorComponent={() => <Div classNames={["h-{4}"]} />}
            onEndReachedThreshold={0.5}
            ListEmptyComponent={() => <NoResults isShowing={!options.length} />}
          />
        </View>
      </TouchableOpacity>
    </Modal>
  );
};
