import {
  Activity, AlarmClock, AlertTriangle, Anchor, ArrowDown, ArrowLeft, ArrowRight,
  ArrowUpRight, Award, Banknote, Beef, BookOpen, Bookmark, Brain, Briefcase,
  Building2, Calculator, Calendar, CarFront, Check, CheckCircle2, ChevronDown,
  ChevronRight, ChevronsRight, Circle, CircleDot, Clock, Coffee, Compass, Cross,
  Crosshair, Crown, Droplets, Dumbbell, ExternalLink, Filter, Flame, Footprints,
  Gauge, Globe2, GraduationCap, Grid2x2, Hammer, Hand, HeartHandshake, Home,
  Info, Landmark, Layers, LayoutGrid, Library, LineChart, ListChecks, Lock, MapPin,
  Menu, Minus, Mountain, Paintbrush, Percent, PiggyBank, Plane, Play, Plug, Plus,
  Quote, Radar, Rocket, RotateCcw, Ruler, Scale, Scissors, Search, Shield,
  ShieldAlert, Ship, Shirt, Sparkles, Star, Swords, Target, Tent, Thermometer,
  Timer, TrendingDown, TrendingUp, Trophy, Users, Utensils, Video, Wallet, Watch,
  Waves, Wind, Wrench, X, Youtube, Zap, ChevronLeft, TimerReset, Eye, HeartPulse,
  Moon, Sun, Palette, SlidersHorizontal, Wifi, Brush, HardHat,
  Bandage, Battery, Bell, Cloud, Contrast, Fuel, Heart, HelpCircle, Leaf, MessageCircle, Mic, Network, Package, Pause, Phone, Repeat, ShoppingCart, Snowflake, Soup, Sunset, TreePine, User, Wheat,
  Candy, Egg, CookingPot, Shuffle, Settings, Bug, Copy, Send, ShieldCheck, Megaphone,
} from 'lucide-react'

const map = {
  Activity, AlarmClock, AlertTriangle, Anchor, ArrowDown, ArrowLeft, ArrowRight,
  ArrowUpRight, Award, Banknote, Beef, BookOpen, Bookmark, Brain, Briefcase,
  Building2, Calculator, Calendar, CarFront, Check, CheckCircle2, ChevronDown,
  ChevronRight, ChevronsRight, Circle, CircleDot, Clock, Coffee, Compass, Cross,
  Crosshair, Crown, Droplets, Dumbbell, ExternalLink, Filter, Flame, Footprints,
  Gauge, Globe2, GraduationCap, Grid2x2, Hammer, Hand, HeartHandshake, Home,
  Info, Landmark, Layers, LayoutGrid, Library, LineChart, ListChecks, Lock, MapPin,
  Menu, Minus, Mountain, Paintbrush, Percent, PiggyBank, Plane, Play, Plug, Plus,
  Quote, Radar, Rocket, RotateCcw, Ruler, Scale, Scissors, Search, Shield,
  ShieldAlert, Ship, Shirt, Sparkles, Star, Swords, Target, Tent, Thermometer,
  Timer, TrendingDown, TrendingUp, Trophy, Users, Utensils, Video, Wallet, Watch,
  Waves, Wind, Wrench, X, Youtube, Zap, ChevronLeft, TimerReset, Eye, HeartPulse,
  Moon, Sun, Palette, SlidersHorizontal, Wifi, Brush, HardHat,
  Bandage, Battery, Bell, Cloud, Contrast, Fuel, Heart, HelpCircle, Leaf, MessageCircle, Mic, Network, Package, Pause, Phone, Repeat, ShoppingCart, Snowflake, Soup, Sunset, TreePine, User, Wheat,
  Candy, Egg, CookingPot, Shuffle, Settings, Bug, Copy, Send, ShieldCheck, Megaphone,
}

export default function Icon({ name, size = 18, strokeWidth = 1.8, className = '', ...rest }) {
  const Cmp = map[name] || CircleDot
  return <Cmp size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" {...rest} />
}
