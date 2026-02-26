import { LinearGradient } from 'expo-linear-gradient';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedRef,
  useAnimatedStyle,
  useScrollOffset,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const HEADER_HEIGHT = 100;
const PARALLAX_FACTOR = 0.5;

interface ParallaxSettingsHeaderProps {
  children: React.ReactNode;
}

export function ParallaxSettingsHeader({ children }: ParallaxSettingsHeaderProps) {
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollOffset = useScrollOffset(scrollRef);
  const insets = useSafeAreaInsets();
  const screenWidth = Dimensions.get('window').width;

  const headerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          scrollOffset.value,
          [0, HEADER_HEIGHT],
          [0, HEADER_HEIGHT * PARALLAX_FACTOR]
        ),
      },
    ],
  }));

  return (
    <View style={styles.container}>
      <Animated.ScrollView
        ref={scrollRef}
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { minWidth: screenWidth }]}
        showsVerticalScrollIndicator={false}
        scrollEventThrottle={16}
      >
        <Animated.View
          style={[
            styles.headerWrapper,
            headerAnimatedStyle,
            {
              marginLeft: -insets.left,
              marginRight: -insets.right,
            },
          ]}
        >
          <LinearGradient
            colors={['#023859', '#121E32']}
            style={styles.gradient}
          />
        </Animated.View>
        <View
          style={[
            styles.content,
            {
              marginLeft: -insets.left,
              marginRight: -insets.right,
              paddingLeft: 20 + insets.left,
              paddingRight: 20 + insets.right,
            },
          ]}
        >
          {children}
        </View>
      </Animated.ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  scrollView: {
    flex: 1,
    width: '100%',
    backgroundColor: 'white',
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 24,
    alignItems: 'stretch',
  },
  headerWrapper: {
    overflow: 'hidden',
    alignSelf: 'stretch',
  },
  gradient: {
    alignSelf: 'stretch',
    paddingBottom: 20,
    minHeight: HEADER_HEIGHT,
    overflow: 'hidden',
  },
  content: {
    backgroundColor: 'white',
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    marginTop: -35,
    paddingTop: 24,
    minHeight: 400,
    overflow: 'hidden',
  },
});
