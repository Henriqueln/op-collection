import { SETS } from "../sets";
import { FormatEnum, LeaderEnum, PlacementTier, Stores, StoresEnum, TournamentType } from "./tournament.enum";

export const TournamentsData = [
    //OP01
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP01, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1641069995000, rounds: [] },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP01, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1641069995000, rounds: [] },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP01, store: StoresEnum.POP_N_PLAY, tournamentType: TournamentType.LocalMedium, players: 8, placement: 1, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP01, store: StoresEnum.OPE, tournamentType: TournamentType.TreasureCup, players: 512, placement: 147, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RG_LAW, set: FormatEnum.OP01, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RG_LAW, set: FormatEnum.OP01, store: StoresEnum.DUELOS_DE_HONRA, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP01, store: StoresEnum.CRITICAL_HIT, tournamentType: TournamentType.LocalMedium, players: 16, placement: 4, date: 1672605995000, rounds: [], location: 'Lisboa' },
    //O03
    { leader: LeaderEnum.RED_ACE, set: FormatEnum.OP03, store: StoresEnum.RAID_N_TRADE, tournamentType: TournamentType.Regional, players: 1024, placement: 47, date: 1672605995000, rounds: [] },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP03, store: StoresEnum.RAID_N_TRADE, tournamentType: TournamentType.Regional, players: 1024, placement: 256, date: 1672605995000, rounds: [] },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP03, store: StoresEnum.RAID_N_TRADE, tournamentType: TournamentType.Regional, players: 1024, placement: 256, date: 1672605995000, rounds: [] },
    { leader: LeaderEnum.RED_ACE, set: FormatEnum.OP03, store: StoresEnum.RAID_N_TRADE, tournamentType: TournamentType.Regional, players: 1024, placement: 256, date: 1672605995000, rounds: [] },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP03, store: StoresEnum.PECOCCITANIA, tournamentType: TournamentType.Regional, players: 256, placement: 128, date: 1672605995000, rounds: [], location: 'Toulouse' },
    { leader: LeaderEnum.RED_ACE, set: FormatEnum.OP03, store: StoresEnum.PLAYERS_SPOT, tournamentType: TournamentType.StoreTreasureCup, players: 32, placement: 1, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ACE, set: FormatEnum.OP03, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 1, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ACE, set: FormatEnum.OP03, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 1, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ACE, set: FormatEnum.OP03, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalSmall, players: 6, placement: 1, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ACE, set: FormatEnum.OP03, store: StoresEnum.PLAYERS_SPOT, tournamentType: TournamentType.LocalMedium, players: 16, placement: 4, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP03, store: StoresEnum.PLAYERS_SPOT, tournamentType: TournamentType.LocalMedium, players: 16, placement: 1, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP03, store: StoresEnum.WEATHERLIGHT, tournamentType: TournamentType.StoreTreasureCup, players: 32, placement: 8, date: 1672605995000, rounds: [], location: 'Évora' },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP03, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalSmall, players: 6, placement: 1, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP03, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalSmall, players: 6, placement: 1, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP03, store: StoresEnum.CONFLUX, tournamentType: TournamentType.LocalSmall, players: 6, placement: 1, date: 1672605995000, rounds: [], location: 'Lisboa' },
    //OP04
    { leader: LeaderEnum.YELLOW_KATAKURI, set: FormatEnum.OP04, store: StoresEnum.OPE, tournamentType: TournamentType.Regional, players: 1024, placement: 512, date: 1672605995000, rounds: [], location: 'Liverpool' },
    { leader: LeaderEnum.YELLOW_KATAKURI, set: FormatEnum.OP04, store: StoresEnum.CRITICAL_HIT, tournamentType: TournamentType.StoreTreasureCup, players: 32, placement: 1, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.YELLOW_KATAKURI, set: FormatEnum.OP04, store: StoresEnum.VERSUS, tournamentType: TournamentType.StoreTreasureCup, players: 32, placement: 4, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.YELLOW_KATAKURI, set: FormatEnum.OP04, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 1, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.YELLOW_KATAKURI, set: FormatEnum.OP04, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 1, date: 1672605995000, rounds: [], location: 'Lisboa' },
    //OP05
    { leader: LeaderEnum.PURPLE_LUFFY, set: FormatEnum.OP05, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalSmall, players: 6, placement: 1, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.BLUE_NAMI, set: FormatEnum.OP05, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalSmall, players: 6, placement: 1, date: 1672605995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.YELLOW_ENEL, set: FormatEnum.OP05, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 8, date: 1704314795000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.YELLOW_KATAKURI, set: FormatEnum.OP05, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalSmall, players: 6, placement: 1, date: 1704573995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP05, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1704919595000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP05, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 8, date: 1707338795000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ACE, set: FormatEnum.OP05, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1709757995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ACE, set: FormatEnum.OP05, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1710362795000, rounds: [], location: 'Lisboa' },
    //OP06
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP06, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 1, date: 1710967595000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP06, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalMedium, players: 16, placement: 4, date: 1711226795000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP06, store: StoresEnum.DUELOS_DE_HONRA, tournamentType: TournamentType.LocalSmall, players: 6, placement: 1, date: 1711313195000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP06, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalMedium, players: 16, placement: 4, date: 1711831595000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP06, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 1, date: 1712177195000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP06, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalMedium, players: 16, placement: 1, date: 1712436395000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP06, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1712781995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP06, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1713041195000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP06, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 1, date: 1713473195000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP06, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalMedium, players: 16, placement: 1, date: 1713645995000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP06, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1713991595000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP06, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalMedium, players: 16, placement: 4, date: 1714250795000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP06, store: StoresEnum.PECOCCITANIA, tournamentType: TournamentType.Regional, players: 1024, placement: 512, date: 1716065195000, rounds: [], location: 'Toulouse' },
    { leader: LeaderEnum.BY_ACE, set: FormatEnum.OP06, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1717015595000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ACE, set: FormatEnum.OP06, store: StoresEnum.TAVERNA, tournamentType: TournamentType.LocalMedium, players: 16, placement: 4, date: 1718052395000, rounds: [], location: 'Curitiba' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP06, store: StoresEnum.MERURU, tournamentType: TournamentType.LocalMedium, players: 16, placement: 4, date: 1718916395000, rounds: [], location: 'Curitiba' },
    //OP07    
    { leader: LeaderEnum.GREEN_BONNEY, set: FormatEnum.OP07, store: StoresEnum.DUELOS_DE_HONRA, tournamentType: TournamentType.LocalSmall, players: 8, placement: 1, date: 1719780395000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP07, store: StoresEnum.PLAYERS_SPOT, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1720298795000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP07, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 1, date: 1720644395000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ACE, set: FormatEnum.OP07, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1721249195000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP07, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 1, date: 1722458795000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LAW, set: FormatEnum.OP07, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 8, date: 1722717995000, rounds: [], location: 'Lisboa' },
    //OP09
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP09, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalMedium, players: 16, placement: 1, date: 1728161195000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP09, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 1, date: 1729802795000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_SHANKS, set: FormatEnum.OP09, store: StoresEnum.DUELOS_DE_HONRA, tournamentType: TournamentType.LocalSmall, players: 8, placement: 1, date: 1734295595000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_SHANKS, set: FormatEnum.OP09, store: StoresEnum.DUELOS_DE_HONRA, tournamentType: TournamentType.LocalSmall, players: 8, placement: 1, date: 1734900395000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_SHANKS, set: FormatEnum.OP09, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 8, date: 1736369195000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_SHANKS, set: FormatEnum.OP09, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalSmall, players: 8, placement: 1, date: 1736628395000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_SHANKS, set: FormatEnum.OP09, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 8, date: 1737578795000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_SHANKS, set: FormatEnum.OP09, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1738183595000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LUFFY, set: FormatEnum.OP09, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1739393195000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RU_MARCO, set: FormatEnum.OP09, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1740602795000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RU_MARCO, set: FormatEnum.OP09, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalSmall, players: 8, placement: 1, date: 1740861995000, rounds: [], location: 'Lisboa' },
    //OP10
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP10, store: StoresEnum.DUELOS_DE_HONRA, tournamentType: TournamentType.LocalSmall, players: 8, placement: 1, date: 1741553195000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP10, store: StoresEnum.PTMERCH, tournamentType: TournamentType.LocalSmall, players: 8, placement: 1, date: 1742676395000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP10, store: StoresEnum.OPE, tournamentType: TournamentType.RegionalSideEvent, players: 64, placement: 4, date: 1744490795000, rounds: [], location: 'Londres' },
    { leader: LeaderEnum.RP_LUFFY, set: FormatEnum.OP10, store: StoresEnum.GG_LOUNGE, tournamentType: TournamentType.StoreChampionship, players: 32, placement: 4, date: 1745095595000, rounds: [], location: 'Viseu' },
    { leader: LeaderEnum.RP_LUFFY, set: FormatEnum.OP10, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 8, date: 1745441195000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RU_MARCO, set: FormatEnum.OP10, store: StoresEnum.LOTUS_MARKET, tournamentType: TournamentType.LocalSmall, players: 8, placement: 2, date: 1745527595000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP10, store: StoresEnum.DUELOS_DE_HONRA, tournamentType: TournamentType.LocalSmall, players: 8, placement: 1, date: 1746391595000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RP_LUFFY, set: FormatEnum.OP10, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 8, date: 1746909995000, rounds: [], location: 'Lisboa' },
    //OP11
    { leader: LeaderEnum.RU_MARCO, set: FormatEnum.OP11, store: StoresEnum.MERCADIA, tournamentType: TournamentType.LocalMedium, players: 16, placement: 4, date: 1747169195000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP11, store: StoresEnum.MERCADIA, tournamentType: TournamentType.LocalMedium, players: 16, placement: 1, date: 1749588395000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP11, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1749674795000, rounds: [], location: 'Lisboa' },
    {
        leader: LeaderEnum.RU_MARCO,
        set: FormatEnum.OP11,
        store: StoresEnum.GAMERSWORLD,
        tournamentType: TournamentType.Regional,
        players: 256,
        placement: 84,
        date: 1749933995000,
        rounds: [
            { number: 1, opponent: LeaderEnum.GY_LAW, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.UP_LUFFY, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.UP_LUFFY, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.RG_SMOKER, wonDice: false, won: false },
            { number: 5, opponent: LeaderEnum.RY_BETTY, wonDice: false, won: false },
            { number: 6, opponent: LeaderEnum.BLUE_BUGGY, wonDice: false, won: true },
            { number: 7, opponent: LeaderEnum.YELLOW_KALGARA, wonDice: false, won: false },
            { number: 8, opponent: LeaderEnum.GP_LUFFY, wonDice: false, won: false },
        ],
        location: 'Dublin'
    },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP11, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 4, date: 1750279595000, rounds: [], location: 'Lisboa' },
    { leader: LeaderEnum.RU_MARCO, set: FormatEnum.OP11, store: StoresEnum.VERSUS, tournamentType: TournamentType.LocalBig, players: 20, placement: 1, date: 1750884395000, rounds: [], location: 'Lisboa' },
    {
        leader: LeaderEnum.RU_MARCO,
        set: FormatEnum.OP11,
        store: StoresEnum.PECOCCITANIA,
        tournamentType: TournamentType.Regional,
        players: 1024,
        placement: 301,
        date: 1751143595000,
        rounds: [
            { number: 1, opponent: LeaderEnum.RY_BETTY, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.RG_SMOKER, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.UP_LUFFY, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.BLUE_BUGGY, wonDice: false, won: false },
            { number: 5, opponent: LeaderEnum.UP_REIJU, wonDice: false, won: false },
            { number: 6, opponent: LeaderEnum.BLUE_NAMI, wonDice: false, won: true },
            { number: 7, opponent: LeaderEnum.PB_LUFFY, wonDice: false, won: true },
            { number: 8, opponent: LeaderEnum.BLACK_TEACH, wonDice: false, won: false },
        ],
        location: 'Toulouse'
    },
    { leader: LeaderEnum.RED_ZORO, set: FormatEnum.OP11, store: StoresEnum.DUELOS_DE_HONRA, tournamentType: TournamentType.LocalSmall, players: 8, placement: 1, date: 1751834795000, rounds: [], location: 'Lisboa' },
    {
        leader: LeaderEnum.RED_ZORO,
        set: FormatEnum.OP11,
        store: StoresEnum.PECOCCITANIA,
        tournamentType: TournamentType.Finals,
        players: 512,
        placement: 170,
        date: 1754167595000,
        rounds: [
            { number: 1, opponent: LeaderEnum.GY_LAW, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.BLUE_BUGGY, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.UP_LUFFY, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.UP_LUFFY, wonDice: false, won: true },
            { number: 5, opponent: LeaderEnum.RY_BETTY, wonDice: false, won: true },
            { number: 6, opponent: LeaderEnum.BLUE_BUGGY, wonDice: false, won: false },
            { number: 7, opponent: LeaderEnum.PB_LUFFY, wonDice: false, won: false },
            { number: 8, opponent: LeaderEnum.RED_ZORO, wonDice: false, won: true },
        ],
        location: 'Paris'
    },
    //OP12
    {
        leader: LeaderEnum.RED_SHANKS,
        store: StoresEnum.VERSUS,
        set: FormatEnum.OP12,
        tournamentType: TournamentType.LocalSmall,
        players: 8,
        placement: 2,
        date: 1755722795000,
        rounds: [
            { number: 1, opponent: LeaderEnum.UP_REIJU, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.RED_RAYLEIGH, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.UP_REIJU, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_RAYLEIGH,
        store: StoresEnum.VERSUS,
        set: FormatEnum.OP12,
        tournamentType: TournamentType.LocalBig,
        players: 20,
        placement: 2,
        date: 1755981995000,
        rounds: [
            { number: 1, opponent: LeaderEnum.UP_SANJI, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.PB_LUFFY, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.RED_ZORO, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.PURPLE_LUFFY, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_RAYLEIGH,
        store: StoresEnum.VERSUS,
        set: FormatEnum.OP12,
        tournamentType: TournamentType.LocalBig,
        players: 14,
        placement: 4,
        date: 1756260262000,
        rounds: [
            { number: 1, opponent: LeaderEnum.BLACK_TEACH, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.BLUE_KUZAN, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.UP_REIJU, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.PB_LUFFY, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_SHANKS,
        store: StoresEnum.LOTUS_MARKET,
        set: FormatEnum.OP12,
        tournamentType: TournamentType.LocalSmall,
        players: 8,
        placement: 1,
        date: 1756413995000,
        rounds: [
            { number: 1, opponent: LeaderEnum.PURPLE_LUFFY, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.UP_REIJU, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.RB_KOBY, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_RAYLEIGH,
        store: StoresEnum.VERSUS,
        set: FormatEnum.OP12,
        tournamentType: TournamentType.LocalBig,
        players: 30,
        placement: 6,
        date: 1756564666000,
        rounds: [
            { number: 1, opponent: LeaderEnum.RU_CAESAR, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.BLUE_KUZAN, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.YELLOW_ENEL, wonDice: true, won: false },
            { number: 4, opponent: LeaderEnum.RED_RAYLEIGH, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_RAYLEIGH,
        store: StoresEnum.DUELOS_DE_HONRA,
        set: FormatEnum.OP12,
        tournamentType: TournamentType.LocalMedium,
        players: 13,
        placement: 3,
        date: 1756665579000,
        rounds: [
            { number: 1, opponent: LeaderEnum.PB_LUFFY, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.BLUE_KUZAN, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.BY_KOALA, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.GREEN_ZORO, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_RAYLEIGH,
        store: StoresEnum.VERSUS,
        set: FormatEnum.OP12,
        tournamentType: TournamentType.LocalBig,
        players: 14,
        placement: 9,
        date: 1756941951000, // 03-Set-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.UP_SANJI, wonDice: true, won: false },
            { number: 2, opponent: LeaderEnum.BLUE_KUZAN, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.UP_LUFFY, wonDice: true, won: false },
            { number: 4, opponent: LeaderEnum.GREEN_BONNEY, wonDice: true, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_SHANKS,
        store: StoresEnum.LOTUS_MARKET,
        set: FormatEnum.OP12,
        tournamentType: TournamentType.LocalMedium,
        players: 8,
        placement: 2,
        date: 1757020786000, // 04-Set-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.YELLOW_KID, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.UP_REIJU, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.UP_LUFFY, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_RAYLEIGH,
        store: StoresEnum.VERSUS,
        set: FormatEnum.OP12,
        tournamentType: TournamentType.LocalBig,
        players: 22,
        placement: 18,
        date: 1757183278000, // 06-Set-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.RY_BETTY, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.YELLOW_ENEL, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.UY_NAMI, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.RB_KOBY, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.PY_ROSINANTE,
        store: StoresEnum.DUELOS_DE_HONRA,
        set: FormatEnum.OP12,
        tournamentType: TournamentType.LocalMedium,
        players: 9,
        placement: 6,
        date: new Date('2025-09-07').getTime(), // 07-Set-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.YELLOW_KATAKURI, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.BLUE_ACE_NEWGATE, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.BLUE_ACE_NEWGATE, wonDice: true, won: false },
            { number: 4, opponent: LeaderEnum.BY_KOALA, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ZORO,
        store: StoresEnum.VERSUS,
        set: FormatEnum.OP12,
        tournamentType: TournamentType.LocalBig,
        players: 21,
        placement: 13,
        date: 1757508054000, // 10-Set-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.BLACK_TEACH, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.YELLOW_KALGARA, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.RED_SHANKS, wonDice: true, won: false },
            { number: 4, opponent: LeaderEnum.UY_NAMI, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_RAYLEIGH,
        store: StoresEnum.ZENITH,
        set: FormatEnum.OP12,
        tournamentType: TournamentType.StoreChampionship,
        players: 22,
        placement: 13,
        date: 1757778726000, // 13-Set-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.RED_RAYLEIGH, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.GREEN_ZORO, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.UP_LUFFY, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.GREEN_BONNEY, wonDice: false, won: false },
            { number: 5, opponent: LeaderEnum.GP_LIM, wonDice: false, won: false },
        ],
        location: 'Leiria'
    },
    {
        leader: LeaderEnum.RED_RAYLEIGH,
        store: StoresEnum.GG_LOUNGE,
        set: FormatEnum.OP12,
        tournamentType: TournamentType.StoreChampionship,
        players: 25,
        placement: 9,
        date: 1757865126000, // 14-Set-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.PB_LUFFY, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.UP_LUFFY, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.BY_KOALA, wonDice: true, won: false },
            { number: 4, opponent: LeaderEnum.YELLOW_KATAKURI, wonDice: true, won: false },
            { number: 5, opponent: LeaderEnum.GREEN_BONNEY, wonDice: false, won: true },
        ],
        location: 'Viseu'
    },
    //PRB02
    {
        leader: LeaderEnum.RED_SHANKS,
        store: StoresEnum.VERSUS,
        set: FormatEnum.PRB02,
        tournamentType: TournamentType.LocalMedium,
        players: 14,
        placement: 9,
        date: new Date('2025-10-22').getTime(), // 22-Oct-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.RED_RAYLEIGH, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.GREEN_BONNEY, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.RG_SMOKER, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.GREEN_ZORO, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_SHANKS,
        store: StoresEnum.DUELOS_DE_HONRA,
        set: FormatEnum.PRB02,
        tournamentType: TournamentType.LocalSmall,
        players: 9,
        placement: 3,
        date: 1761444638000, // 26-Oct-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.BLUE_KUZAN, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.RG_ODEN, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.GREEN_ZORO, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    //OP13
    {
        leader: LeaderEnum.RU_ACE,
        store: StoresEnum.LOTUS_MARKET,
        set: FormatEnum.OP13,
        tournamentType: TournamentType.LocalSmall,
        players: 10,
        placement: 3,
        date: new Date('2025-11-07').getTime(), // 07-Nov-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.RED_RAYLEIGH, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.UY_NAMI, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.RB_SABO, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.RU_ACE, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_ACE,
        store: StoresEnum.VERSUS,
        set: FormatEnum.OP13,
        tournamentType: TournamentType.LocalBig,
        players: 29,
        placement: 5,
        date: new Date('2025-11-08').getTime(), // 08-Nov-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.GREEN_ZORO, wonDice: true, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RP_ROGER,
        store: StoresEnum.DUELOS_DE_HONRA,
        set: FormatEnum.OP13,
        tournamentType: TournamentType.LocalSmall,
        players: 7,
        placement: 4,
        date: new Date('2025-11-08').getTime(), // 08-Nov-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.GREEN_ZORO, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.RED_RAYLEIGH, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.PY_CROCODILE, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_ACE,
        store: StoresEnum.VERSUS,
        set: FormatEnum.OP13,
        tournamentType: TournamentType.LocalBig,
        players: 23,
        placement: 1,
        date: new Date('2025-11-13').getTime(), // 13-Nov-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.RP_SUGAR, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.RP_ROGER, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.RP_ROGER, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.GREEN_ZORO, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_ACE,
        store: StoresEnum.PECOCCITANIA,
        set: FormatEnum.OP13,
        tournamentType: TournamentType.Regional,
        players: 512,
        placement: 512, //Drop
        date: new Date('2025-11-15').getTime(), // 15-Nov-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: false },
            { number: 2, opponent: LeaderEnum.BLUE_DOFFY, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.GREEN_BONNEY, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.GREEN_ZORO, wonDice: true, won: true },
        ],
        location: 'Bordeux'
    },
    {
        leader: LeaderEnum.RP_ROGER,
        store: StoresEnum.PECOCCITANIA,
        set: FormatEnum.OP13,
        tournamentType: TournamentType.RegionalSideEvent,
        players: 56,
        placement: 1, 
        date: new Date('2025-11-15').getTime(), // 15-Nov-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.GREEN_ZORO, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.RB_SABO, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.GREEN_ZORO, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.GREEN_ZORO, wonDice: false, won: true },
        ],
        location: 'Bordeux'
    },
    {
        leader: LeaderEnum.RU_ACE,
        store: StoresEnum.VERSUS,
        set: FormatEnum.OP13,
        tournamentType: TournamentType.StoreTreasureCup,
        players: 35,
        placement: 9, 
        date: new Date('2025-11-22').getTime(), // 22-Nov-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.GREEN_ZORO, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.GP_LIM, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.RU_ACE, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.RU_ACE, wonDice: true, won: true },
            { number: 5, opponent: LeaderEnum.GREEN_ZORO, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_ACE,
        store: StoresEnum.LOTUS_MARKET,
        set: FormatEnum.OP13,
        tournamentType: TournamentType.StoreTreasureCup,
        players: 15,
        placement: 1, 
        date: new Date('2025-11-22').getTime(), // 22-Nov-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.RU_ACE, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.GREEN_ZORO, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.RU_ACE, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.YELLOW_BONNEY,
        store: StoresEnum.DUELOS_DE_HONRA,
        set: FormatEnum.OP13,
        tournamentType: TournamentType.LocalSmall,
        players: 9,
        placement: 2, 
        date: new Date('2025-11-23').getTime(), // 23-Nov-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.RB_SABO, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.RED_RAYLEIGH, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.UB_USOPP, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.BLACK_IMU, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.YELLOW_BONNEY,
        store: StoresEnum.LOTUS_MARKET,
        set: FormatEnum.OP13,
        tournamentType: TournamentType.LocalSmall,
        players: 11,
        placement: 7, 
        date: new Date('2025-11-27').getTime(), // 27-Nov-2025
        rounds: [
            { number: 1, opponent: LeaderEnum.RG_LUFFY_OP13, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.GREEN_ZORO, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.RB_SABO, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_ACE,
        store: StoresEnum.DUELOS_DE_HONRA,
        set: FormatEnum.OP13,
        tournamentType: TournamentType.StoreTreasureCup,
        players: 18,
        placement: 4, 
        date: new Date('2025-11-30').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.RU_ACE, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.RU_ACE, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.GREEN_ZORO, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_ACE,
        store: StoresEnum.VERSUS,
        set: FormatEnum.OP13,
        tournamentType: TournamentType.LocalSmall,
        players: 12,
        placement: 2, 
        date: new Date('2025-12-03').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.PY_PUDDING, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.PURPLE_LUFFY, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.RG_SMOKER, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ZORO,
        store: StoresEnum.LOTUS_MARKET,
        set: FormatEnum.OP13,
        tournamentType: TournamentType.LocalSmall,
        players: 10,
        placement: 5, 
        date: new Date('2025-12-04').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.UY_NAMI, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.RB_SABO, wonDice: true, won: false },
            { number: 4, opponent: LeaderEnum.PURPLE_LUFFY, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },

    // 2026
    {
        leader: LeaderEnum.RED_ZORO,
        store: StoresEnum.DUELOS_DE_HONRA,
        tournamentType: TournamentType.LocalBig,
        players: 20,
        placement: 19, 
        date: new Date('2026-01-04').getTime(), 
        set: FormatEnum.OP13,
        rounds: [
            { number: 1, opponent: LeaderEnum.GP_LIM, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.RB_SABO, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.RU_ACE, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.BYE, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    //OP14
    {
        leader: LeaderEnum.RED_LAW,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalSmall,
        players: 12,
        placement: 3, 
        date: new Date('2026-01-15').getTime(), 
        set: FormatEnum.OP14,
        rounds: [
            { number: 1, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.RED_NEWGATE, wonDice: true, won: false },
            { number: 4, opponent: LeaderEnum.RU_ACE, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_ACE,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalBig,
        players: 32,
        placement: 12, 
        date: new Date('2026-01-17').getTime(), 
        set: FormatEnum.OP14,
        rounds: [
            { number: 1, opponent: LeaderEnum.UY_BOA, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.UP_SANJI, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.UP_LUFFY, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.UP_LUFFY, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.PY_ROSINANTE,
        store: StoresEnum.DUELOS_DE_HONRA,
        tournamentType: TournamentType.LocalBig,
        players: 25,
        placement: 5, 
        set: FormatEnum.OP14,
        date: new Date('2026-01-18').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BLUE_KUZAN, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.RP_ROGER, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.BLUE_JINBE, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.GREEN_MIHAWK, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_LAW,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalBig,
        players: 28,
        placement: 12, 
        set: FormatEnum.OP14,
        date: new Date('2026-01-21').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BLUE_JINBE, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.YELLOW_BONNEY, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.GREEN_BONNEY, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.PURPLE_DOFLAMINGO, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.PY_ROSINANTE,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalMedium,
        players: 14,
        placement: 5, 
        set: FormatEnum.OP14,
        date: new Date('2026-01-22').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RU_ACE, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.BLUE_JINBE, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.RB_SABO_OP13, wonDice: true, won: false },
            { number: 4, opponent: LeaderEnum.UP_SANJI, wonDice: true, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_LAW,
        store: StoresEnum.DUELOS_DE_HONRA,
        tournamentType: TournamentType.LocalBig,
        players: 21,
        placement: 10, 
        set: FormatEnum.OP14,
        date: new Date('2026-01-25').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BY_KOALA, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.GREEN_ZORO, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.GREEN_MIHAWK, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.BLUE_JINBE, wonDice: true, won: true },
            { number: 5, opponent: LeaderEnum.PURPLE_DOFLAMINGO, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.YELLOW_BONNEY,
        store: StoresEnum.DUELOS_DE_HONRA,
        tournamentType: TournamentType.LocalSmall,
        players: 7,
        placement: 1, 
        set: FormatEnum.OP14,
        date: new Date('2026-01-28').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.GREEN_ZORO, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.UY_BOA, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.GP_LUFFY, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RP_ROGER,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalMedium,
        players: 15,
        placement: 6, 
        set: FormatEnum.OP14,
        date: new Date('2026-01-29').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.YELLOW_BONNEY, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.YELLOW_LUFFY, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.PURPLE_DOFLAMINGO, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.UY_BOA, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.PY_ROSINANTE,
        store: StoresEnum.DUELOS_DE_HONRA,
        tournamentType: TournamentType.LocalMedium,
        players: 14,
        placement: 3, 
        set: FormatEnum.OP14,
        date: new Date('2026-02-01').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RB_SABO_OP13, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.GREEN_BONNEY, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.PURPLE_DOFLAMINGO, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.RB_SABO_OP13, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RG_LAW,
        store: StoresEnum.DUELOS_DE_HONRA,
        tournamentType: TournamentType.LocalSmall,
        players: 7,
        placement: 1, 
        set: FormatEnum.OP14,
        date: new Date('2026-02-04').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.GREEN_ZORO, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.UB_USOPP, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.RB_SABO_OP13, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_LAW,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalMedium,
        players: 14,
        placement: 3, 
        set: FormatEnum.OP14,
        date: new Date('2026-02-05').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.GREEN_BONNEY, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.RB_SABO_OP13, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.YELLOW_BONNEY, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.UP_SANJI, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_VIVI_EB03,
        store: StoresEnum.DUELOS_DE_HONRA,
        tournamentType: TournamentType.LocalMedium,
        players: 14,
        placement: 3, 
        set: FormatEnum.EB03,
        date: new Date('2026-02-22').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RP_KID, wonDice: true, won: false },
            { number: 2, opponent: LeaderEnum.BYE, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.RU_ACE, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.PY_ROSINANTE,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalMedium,
        players: 14,
        placement: 6, 
        set: FormatEnum.EB03,
        date: new Date('2026-02-26').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.PURPLE_DOFLAMINGO, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.RG_LUFFY_OP13, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.PURPLE_FOXY, wonDice: true, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_VIVI_EB03,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalMedium,
        players: 11,
        placement: 1, 
        set: FormatEnum.EB03,
        date: new Date('2026-03-06').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BYE, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.YELLOW_LUFFY, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.RG_LUFFY_OP13, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.PURPLE_FOXY, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.PY_ROSINANTE,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalMedium,
        players: 12,
        placement: 3, 
        set: FormatEnum.EB03,
        date: new Date('2026-03-11').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.GREEN_ZORO, wonDice: true, won: false },
            { number: 2, opponent: LeaderEnum.UY_BOA, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.RED_RAYLEIGH, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.PURPLE_DOFLAMINGO, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_VIVI_EB03,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalMedium,
        players: 15,
        placement: 7, 
        set: FormatEnum.EB03,
        date: new Date('2026-03-12').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RB_SABO_OP13, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.YELLOW_LUFFY, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.BLUE_JINBE, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.RG_ODEN, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ZORO,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalMedium,
        players: 12,
        placement: 3, 
        set: FormatEnum.EB03,
        date: new Date('2026-03-25').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.UY_BOA, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.RU_ACE, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: false },
            { number: 4, opponent: LeaderEnum.BLACK_IMU, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.YELLOW_KALGARA,
        store: StoresEnum.DUELOS_DE_HONRA,
        tournamentType: TournamentType.LocalMedium,
        players: 13,
        placement: 6, 
        set: FormatEnum.OP15,
        date: new Date('2026-04-01').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.PY_ROBIN, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.GREEN_UTA, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.PURPLE_ENEL, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.RB_KOBY, wonDice: true, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_LUCY,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalBig,
        players: 23,
        placement: 12, 
        set: FormatEnum.OP15,
        date: new Date('2026-04-02').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.UY_BOA, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.BLUE_BOA, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.RB_KOBY, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.PURPLE_DOFLAMINGO, wonDice: true, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RY_BONNEY,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalBig,
        players: 26,
        placement: 5, 
        set: FormatEnum.OP15,
        date: new Date('2026-04-04').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.UY_NAMI, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.RU_LUCY, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.RG_KRIEG, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.PURPLE_ENEL, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_ACE,
        store: StoresEnum.MERURU,
        tournamentType: TournamentType.LocalSmall,
        players: 9,
        placement: 1, 
        set: FormatEnum.OP15,
        date: new Date('2026-04-16').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.PY_ROSINANTE, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.GP_LIM, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.YELLOW_LUFFY_OP15, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.RU_LUCY, wonDice: true, won: true },
        ],
        location: 'Curitiba'
    },
    {
        leader: LeaderEnum.RU_ACE,
        store: StoresEnum.DUELOS_DE_HONRA,
        tournamentType: TournamentType.LocalSmall,
        players: 6,
        placement: 1, 
        set: FormatEnum.OP15_EXTRA,
        date: new Date('2026-04-22').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RG_LAW, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.UY_BOA, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.GB_BROOK, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_SHANKS,
    store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalSmall,
        players: 10,
        placement: 1, 
        set: FormatEnum.OP15,
        date: new Date('2026-04-30').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.GREEN_ZORO, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.PURPLE_DOFLAMINGO, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.BLACK_CROCODILE, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.RU_VIVI_EB03, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RY_BONNEY,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalBig,
        players: 24,
        placement: 20, 
        set: FormatEnum.OP15,
        date: new Date('2026-05-02').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RG_LUFFY_OP13, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.GREEN_MIHAWK, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.RB_KOBY, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RY_BONNEY,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalBig,
        players: 24,
        placement: 20, 
        set: FormatEnum.OP15,
        date: new Date('2026-05-02').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RG_LUFFY_OP13, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.GREEN_MIHAWK, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.RB_KOBY, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_ACE,
        store: StoresEnum.PTMERCH,
        tournamentType: TournamentType.LocalMedium,
        players: 17,
        placement: 1, 
        set: FormatEnum.OP15,
        date: new Date('2026-05-03').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.YELLOW_KALGARA, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.RU_LUCY, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.RY_BONNEY, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.GREEN_MIHAWK, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.YELLOW_KALGARA,
        store: StoresEnum.DUELOS_DE_HONRA,
        tournamentType: TournamentType.LocalMedium,
        players: 12,
        placement: 7, 
        set: FormatEnum.OP15,
        date: new Date('2026-05-03').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.GREEN_ZORO, wonDice: true, won: false },
            { number: 2, opponent: LeaderEnum.PURPLE_DOFLAMINGO, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.GY_LAW, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.BLACK_TEACH, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.YELLOW_KALGARA,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalMedium,
        players: 14,
        placement: 5, 
        set: FormatEnum.OP15,
        date: new Date('2026-05-07').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.GREEN_BONNEY, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.GREEN_MIHAWK, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.RED_LAW, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.RED_RAYLEIGH, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RY_BONNEY,
        store: StoresEnum.MERCADIA,
        tournamentType: TournamentType.PiratesParty,
        players: 11,
        placement: 7, 
        set: FormatEnum.OP15,
        date: new Date('2026-05-08').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RP_ROGER, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.RED_SHANKS, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.GREEN_ZORO, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.BLACK_IMU, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_ACE,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalBig,
        players: 25,
        placement: 8, 
        set: FormatEnum.OP15,
        date: new Date('2026-05-09').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.BLACK_TEACH, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.PURPLE_DOFLAMINGO, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.UY_NAMI, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_VIVI_EB03,
        store: StoresEnum.CONFLUX,
        tournamentType: TournamentType.LocalSmall,
        players: 8,
        placement: 3, 
        set: FormatEnum.OP15,
        date: new Date('2026-05-15').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RU_ACE, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.PURPLE_ENEL, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.GREEN_BONNEY, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_ACE,
        store: StoresEnum.PTMERCH,
        tournamentType: TournamentType.ExtraGrandBattle,
        players: 23,
        placement: 20, 
        set: FormatEnum.OP15,
        date: new Date('2026-05-17').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RU_ACE, wonDice: true, won: false },
            { number: 2, opponent: LeaderEnum.UY_NAMI, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.GREEN_MIHAWK, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.PY_ROSINANTE,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalSmall,
        players: 9,
        placement: 3, 
        set: FormatEnum.OP15,
        date: new Date('2026-05-22').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.RP_ROGER, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.RU_ACE, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.BY_LUFFY, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.PY_ROSINANTE,
        store: StoresEnum.MERCADIA,
        tournamentType: TournamentType.PiratesParty,
        players: 9,
        placement: 1, 
        set: FormatEnum.OP15,
        date: new Date('2026-05-23').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.GREEN_BONNEY, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.YELLOW_KID, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.UY_BOA, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.RED_SHANKS, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RP_ROGER,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalSmall,
        players: 9,
        placement: 4, 
        set: FormatEnum.OP15,
        date: new Date('2026-05-28').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RED_RAYLEIGH, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.RU_ACE, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.RU_VIVI_EB03, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.BY_MORIA, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RY_BONNEY,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalSmall,
        players: 9,
        placement: 9, 
        set: FormatEnum.OP16,
        date: new Date('2026-06-11').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BYE, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.RU_LUCY, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.RU_ACE, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.GU_LUFFY, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_SHANKS,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalBig,
        players: 27,
        placement: 1, 
        set: FormatEnum.OP16,
        date: new Date('2026-06-13').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.UY_NAMI, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.UP_LUFFY, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.RY_BONNEY, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_SHANKS,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.PiratesParty,
        players: 14,
        placement: 6, 
        set: FormatEnum.OP16,
        date: new Date('2026-06-13').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.PURPLE_ENEL, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.PURPLE_ENEL, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.RB_KOBY, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.RED_SHANKS, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_SHANKS,
        store: StoresEnum.DUELOS_DE_HONRA,
        tournamentType: TournamentType.LocalSmall,
        players: 11,
        placement: 4, 
        set: FormatEnum.OP16,
        date: new Date('2026-06-14').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BY_TEACH, wonDice: true, won: false },
            { number: 2, opponent: LeaderEnum.RU_LUCY, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.BLUE_KUZAN, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.RB_KOBY, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalSmall,
        players: 7,
        placement: 1, 
        set: FormatEnum.OP16,
        date: new Date('2026-06-18').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RU_VIVI_EB03, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.RP_ROGER, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.GU_ZORO_SANJI, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalBig,
        players: 30,
        placement: 15, 
        set: FormatEnum.OP16,
        date: new Date('2026-06-20').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.PURPLE_ENEL, wonDice: true, won: false },
            { number: 2, opponent: LeaderEnum.BY_TEACH, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.GREEN_MIHAWK, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.UY_BOA, wonDice: true, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalMedium,
        players: 16,
        placement: 3, 
        set: FormatEnum.OP16,
        date: new Date('2026-06-26').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.PURPLE_SENGOKU, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.UY_NAMI, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.UY_BOA, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.BY_TEACH, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalBig,
        players: 19,
        placement: 3, 
        set: FormatEnum.OP16,
        date: new Date('2026-06-27').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RU_ACE, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.BY_TEACH, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.RG_LUFFY_OP13, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.UY_NAMI, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.PTMERCH,
        tournamentType: TournamentType.LocalMedium,
        players: 12,
        placement: 7, 
        set: FormatEnum.OP16,
        date: new Date('2026-06-28').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RG_LUFFY_OP13, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.BLACK_IMU, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.BLUE_BUGGY, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_SHANKS,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalMedium,
        players: 16,
        placement: 4, 
        set: FormatEnum.OP16,
        date: new Date('2026-07-02').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RU_LUCY, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.BLACK_YAMATO, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.BLACK_IMU, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.GU_LUFFY, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalBig,
        players: 31,
        placement: 5, 
        set: FormatEnum.OP16,
        date: new Date('2026-07-04').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BLUE_BUGGY_OP16, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.RB_KOBY, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.PURPLE_ENEL, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.RG_LUFFY_OP13, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalSmall,
        players: 11,
        placement: 5, 
        set: FormatEnum.OP16,
        date: new Date('2026-07-09').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.UY_NAMI, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.UY_BOA, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.GREEN_MIHAWK, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.UY_NAMI, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalSmall,
        players: 11,
        placement: 5, 
        set: FormatEnum.OP16,
        date: new Date('2026-07-16').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BLACK_YAMATO, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.RG_LUFFY_OP13, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.RED_SHANKS, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.GP_LIM, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RG_CHOPPER,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalMedium,
        players: 17,
        placement: 9, 
        set: FormatEnum.OP16,
        date: new Date('2026-07-09').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.PURPLE_SENGOKU, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.GREEN_ZORO, wonDice: true, won: false },
            { number: 3, opponent: LeaderEnum.BY_TEACH, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.YELLOW_ENEL, wonDice: false, won: true },
            { number: 5, opponent: LeaderEnum.UY_BOA, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.PTMERCH,
        tournamentType: TournamentType.LocalMedium,
        players: 12,
        placement: 6, 
        set: FormatEnum.OP16,
        date: new Date('2026-07-26').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BYE, wonDice: true, won: true },
            { number: 2, opponent: LeaderEnum.RP_ROGER, wonDice: true, won: true },
            { number: 3, opponent: LeaderEnum.GU_LUFFY, wonDice: false, won: false },
            { number: 4, opponent: LeaderEnum.BY_TEACH, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalMedium,
        players: 18,
        placement: 9, 
        set: FormatEnum.OP16,
        date: new Date('2026-07-30').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BLACK_YAMATO, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.GREEN_MIHAWK, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.GU_LUFFY, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.UP_REIJU, wonDice: false, won: true },
            { number: 5, opponent: LeaderEnum.RG_LUFFY_OP13, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalBig,
        players: 23,
        placement: 5, 
        set: FormatEnum.OP17,
        date: new Date('2026-08-28').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BLACK_YAMATO, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.RED_ACE_OP16, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.RB_SABO_OP13, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.RB_SABO_OP13, wonDice: false, won: false },
            { number: 5, opponent: LeaderEnum.PURPLE_KAIDO_OP17, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalBig,
        players: 32,
        placement: 8, 
        set: FormatEnum.OP17,
        date: new Date('2026-08-30').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BLUE_ROCKS, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.PURPLE_ENEL, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.PY_ROSINANTE, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.GREEN_SHANKS, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.MERCADIA,
        tournamentType: TournamentType.LocalBig,
        players: 21,
        placement: 10, 
        set: FormatEnum.OP17,
        date: new Date('2026-09-01').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RED_ACE_OP16, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.GREEN_MIHAWK, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.PURPLE_KAIDO_OP17, wonDice: true, won: false },
            { number: 4, opponent: LeaderEnum.BLUE_ROCKS, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalSmall,
        players: 13,
        placement: 3, 
        set: FormatEnum.OP17,
        date: new Date('2026-09-03').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.UY_BOA, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.RB_SABO_OP13, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.RB_SABO_OP13, wonDice: true, won: false },
            { number: 4, opponent: LeaderEnum.UY_BOA, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.ACE_LUFFY,
        store: StoresEnum.PTMERCH,
        tournamentType: TournamentType.LocalSmall,
        players: 7,
        placement: 4, 
        set: FormatEnum.OP17,
        date: new Date('2026-09-06').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.YELLOW_LINLIN_OP17, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.BYE, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.BLACK_LUFFY_OP17, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_ACE_OP16,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalBig,
        players: 23,
        placement: 4, 
        set: FormatEnum.OP17,
        date: new Date('2026-09-10').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RU_ACE, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.BLUE_ROCKS, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.PURPLE_ENEL, wonDice: true, won: false },
            { number: 4, opponent: LeaderEnum.PY_ROBIN, wonDice: true, won: true },
            { number: 5, opponent: LeaderEnum.UY_BOA, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.ACE_LUFFY,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalBig,
        players: 22,
        placement: 1, 
        set: FormatEnum.OP17,
        date: new Date('2026-09-11').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.GREEN_MIHAWK, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.BLACK_LUFFY_OP17, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.PY_PUDDING, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.PURPLE_KAIDO, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.ACE_LUFFY,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalBig,
        players: 22,
        placement: 1, 
        set: FormatEnum.OP17,
        date: new Date('2026-09-11').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.GREEN_MIHAWK, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.BLACK_LUFFY_OP17, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.PY_PUDDING, wonDice: true, won: true },
            { number: 4, opponent: LeaderEnum.PURPLE_KAIDO, wonDice: true, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.ACE_LUFFY,
        store: StoresEnum.PTMERCH,
        tournamentType: TournamentType.LocalSmall,
        players: 7,
        placement: 1, 
        set: FormatEnum.OP17,
        date: new Date('2026-09-12').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.PY_PUDDING, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.GREEN_SHANKS, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_RAYLEIGH,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalSmall,
        players: 9,
        placement: 1, 
        set: FormatEnum.OP17,
        date: new Date('2026-11-20').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.PY_ROBIN, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.BY_TEACH, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.RB_SABO_OP13, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.BLUE_ROCKS, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RED_LAW,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalMedium,
        players: 17,
        placement: 8, 
        set: FormatEnum.OP18,
        date: new Date('2026-11-26').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BLUE_BUGGY_OP16, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.PURPLE_ENEL, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.BLUE_ROCKS, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.PB_GUNKO, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.GP_FRANKY,
        store: StoresEnum.VERSUS,
        tournamentType: TournamentType.LocalMedium,
        players: 17,
        placement: 2, 
        set: FormatEnum.OP18,
        date: new Date('2026-11-28').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.BY_SPANDAM, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.BLUE_ROCKS, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.BLUE_ROCKS, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.BLUE_ALL_SUNDAY, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_KAROO,
        store: StoresEnum.PTMERCH,
        tournamentType: TournamentType.LocalSmall,
        players: 6,
        placement: 4, 
        set: FormatEnum.OP18,
        date: new Date('2026-11-29').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.PB_GUNKO, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.BY_SPANDAM, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.RU_KAROO,
        store: StoresEnum.FELLOWSHIP,
        tournamentType: TournamentType.LocalSmall,
        players: 8,
        placement: 4, 
        set: FormatEnum.OP18,
        date: new Date('2026-12-01').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.ACE_LUFFY, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.BY_SPANDAM, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.RU_KAROO, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.GP_FRANKY,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.StoreTreasureCup,
        players: 10,
        placement: 4, 
        set: FormatEnum.OP18,
        date: new Date('2026-12-12').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RP_LUFFY, wonDice: false, won: false },
            { number: 2, opponent: LeaderEnum.BLUE_ROCKS, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.BLUE_BUGGY, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.BYE, wonDice: false, won: true },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.GP_FRANKY,
        store: StoresEnum.PLAYERS_SPOT,
        tournamentType: TournamentType.StoreTreasureCup,
        players: 10,
        placement: 3, 
        set: FormatEnum.OP18,
        date: new Date('2026-12-13').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.RED_LAW, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.RED_LAW, wonDice: false, won: true },
            { number: 3, opponent: LeaderEnum.GU_LUFFY, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },
    {
        leader: LeaderEnum.GP_FRANKY,
        store: StoresEnum.LOTUS_MARKET,
        tournamentType: TournamentType.LocalMedium,
        players: 10,
        placement: 8, 
        set: FormatEnum.OP18,
        date: new Date('2026-12-17').getTime(), 
        rounds: [
            { number: 1, opponent: LeaderEnum.GREEN_SHANKS, wonDice: false, won: true },
            { number: 2, opponent: LeaderEnum.RU_KAROO, wonDice: false, won: false },
            { number: 3, opponent: LeaderEnum.UY_BOA, wonDice: false, won: true },
            { number: 4, opponent: LeaderEnum.BLUE_ALL_SUNDAY, wonDice: false, won: false },
        ],
        location: 'Lisboa'
    },

]