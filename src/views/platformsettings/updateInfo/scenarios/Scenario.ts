export interface RootObject {
 data:  Scenario[];
 links: Links;
 meta:  Meta;
}

export interface Scenario {
 id:               number;
 line_deal:        LineDeal;
 name:             string;
 pro_line_deal_id: number;
 sub_scenarios:    SubScenario[];
}

export interface LineDeal {
 by_score:        number;
 id:              number;
 name:            Name;
 only_point_sale: number;
}

export enum Name {
 BodegaBbc = "BODEGA BBC",
 PubBbc = "PUB BBC",
}

export interface SubScenario {
 id:                    number;
 name:                  string;
 position_sub_scenario: PositionSubScenario[];
 pro_scene_id:          number;
}

export interface PositionSubScenario {
 id:                 number;
 pints:              string;
 position:           Position;
 pro_position_id:    number;
 pro_subscenario_id: number;
}

export interface Position {
 id:   number;
 name: string;
}

export interface Links {
 first: string;
 last:  string;
 next:  string;
 prev:  null;
}

export interface Meta {
 current_page: number;
 from:         number;
 last_page:    number;
 links:        Link[];
 path:         string;
 per_page:     number;
 to:           number;
 total:        number;
}

export interface Link {
 active: boolean;
 label:  string;
 url:    null | string;
}
