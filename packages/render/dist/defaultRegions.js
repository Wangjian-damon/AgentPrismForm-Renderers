"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_CN_REGIONS = exports.REGION_LEVEL_CAP = void 0;
exports.toCascadeTreeOptions = toCascadeTreeOptions;
exports.createDefaultLinkageFetcher = createDefaultLinkageFetcher;
/** 台湾一级截断；港澳二级截断 */
exports.REGION_LEVEL_CAP = {
    '710000': 1,
    '810000': 2,
    '820000': 2,
};
/**
 * 轻量示意中国省市区（覆盖全国 34 个省级行政区 + 代表城市与重点区县）。
 * 仅作零配置默认兜底，宿主注入 loadAddressChildren / _linkageFetcher 或配置 initOptions 后自动覆盖。
 */
exports.DEFAULT_CN_REGIONS = [
    {
        code: '110000',
        name: '北京市',
        child: [
            {
                code: '110100',
                name: '北京市',
                child: [
                    { code: '110101', name: '东城区' },
                    { code: '110102', name: '西城区' },
                    { code: '110105', name: '朝阳区' },
                    { code: '110108', name: '海淀区' },
                    { code: '110106', name: '丰台区' },
                ],
            },
        ],
    },
    {
        code: '310000',
        name: '上海市',
        child: [
            {
                code: '310100',
                name: '上海市',
                child: [
                    { code: '310101', name: '黄浦区' },
                    { code: '310104', name: '徐汇区' },
                    { code: '310106', name: '静安区' },
                    { code: '310115', name: '浦东新区' },
                ],
            },
        ],
    },
    {
        code: '440000',
        name: '广东省',
        child: [
            {
                code: '440100',
                name: '广州市',
                child: [
                    { code: '440103', name: '荔湾区' },
                    { code: '440104', name: '越秀区' },
                    { code: '440106', name: '天河区' },
                    { code: '440105', name: '海珠区' },
                ],
            },
            {
                code: '440300',
                name: '深圳市',
                child: [
                    { code: '440303', name: '罗湖区' },
                    { code: '440304', name: '福田区' },
                    { code: '440305', name: '南山区' },
                    { code: '440306', name: '宝安区' },
                ],
            },
            {
                code: '440600',
                name: '佛山市',
                child: [
                    { code: '440604', name: '禅城区' },
                    { code: '440605', name: '南海区' },
                    { code: '440606', name: '顺德区' },
                ],
            },
        ],
    },
    {
        code: '330000',
        name: '浙江省',
        child: [
            {
                code: '330100',
                name: '杭州市',
                child: [
                    { code: '330102', name: '上城区' },
                    { code: '330106', name: '西湖区' },
                    { code: '330108', name: '滨江区' },
                    { code: '330110', name: '余杭区' },
                ],
            },
            {
                code: '330200',
                name: '宁波市',
                child: [
                    { code: '330203', name: '海曙区' },
                    { code: '330212', name: '鄞州区' },
                ],
            },
        ],
    },
    {
        code: '320000',
        name: '江苏省',
        child: [
            {
                code: '320100',
                name: '南京市',
                child: [
                    { code: '320102', name: '玄武区' },
                    { code: '320105', name: '建邺区' },
                    { code: '320106', name: '鼓楼区' },
                ],
            },
            {
                code: '320500',
                name: '苏州市',
                child: [
                    { code: '320505', name: '虎丘区' },
                    { code: '320508', name: '姑苏区' },
                    { code: '320583', name: '昆山市' },
                ],
            },
        ],
    },
    {
        code: '510000',
        name: '四川省',
        child: [
            {
                code: '510100',
                name: '成都市',
                child: [
                    { code: '510104', name: '锦江区' },
                    { code: '510107', name: '武侯区' },
                    { code: '510108', name: '成华区' },
                    { code: '510116', name: '双流区' },
                ],
            },
        ],
    },
    {
        code: '420000',
        name: '湖北省',
        child: [
            {
                code: '420100',
                name: '武汉市',
                child: [
                    { code: '420102', name: '江岸区' },
                    { code: '420106', name: '武昌区' },
                    { code: '420111', name: '洪山区' },
                ],
            },
        ],
    },
    {
        code: '610000',
        name: '陕西省',
        child: [
            {
                code: '610100',
                name: '西安市',
                child: [
                    { code: '610103', name: '碑林区' },
                    { code: '610113', name: '雁塔区' },
                    { code: '610112', name: '未央区' },
                ],
            },
        ],
    },
    {
        code: '350000',
        name: '福建省',
        child: [
            {
                code: '350100',
                name: '福州市',
                child: [
                    { code: '350102', name: '鼓楼区' },
                    { code: '350103', name: '台江区' },
                ],
            },
            {
                code: '350200',
                name: '厦门市',
                child: [
                    { code: '350203', name: '思明区' },
                    { code: '350206', name: '湖里区' },
                ],
            },
        ],
    },
    {
        code: '370000',
        name: '山东省',
        child: [
            {
                code: '370100',
                name: '济南市',
                child: [
                    { code: '370102', name: '历下区' },
                    { code: '370103', name: '市中区' },
                ],
            },
            {
                code: '370200',
                name: '青岛市',
                child: [
                    { code: '370202', name: '市南区' },
                    { code: '370212', name: '崂山区' },
                ],
            },
        ],
    },
    {
        code: '120000',
        name: '天津市',
        child: [
            {
                code: '120100',
                name: '天津市',
                child: [
                    { code: '120101', name: '和平区' },
                    { code: '120104', name: '南开区' },
                    { code: '120116', name: '滨海新区' },
                ],
            },
        ],
    },
    {
        code: '500000',
        name: '重庆市',
        child: [
            {
                code: '500100',
                name: '重庆市',
                child: [
                    { code: '500103', name: '渝中区' },
                    { code: '500105', name: '江北区' },
                    { code: '500112', name: '渝北区' },
                ],
            },
        ],
    },
    {
        code: '230000',
        name: '黑龙江省',
        child: [
            {
                code: '230100',
                name: '哈尔滨市',
                child: [
                    { code: '230102', name: '道里区' },
                    { code: '230103', name: '南岗区' },
                    { code: '230104', name: '道外区' },
                    { code: '230108', name: '平房区' },
                ],
            },
            {
                code: '230200',
                name: '齐齐哈尔市',
                child: [
                    { code: '230202', name: '龙沙区' },
                    { code: '230203', name: '建华区' },
                ],
            },
        ],
    },
    {
        code: '210000',
        name: '辽宁省',
        child: [
            {
                code: '210100',
                name: '沈阳市',
                child: [
                    { code: '210102', name: '和平区' },
                    { code: '210103', name: '沈河区' },
                ],
            },
            {
                code: '210200',
                name: '大连市',
                child: [
                    { code: '210202', name: '中山区' },
                    { code: '210204', name: '沙河口区' },
                ],
            },
        ],
    },
    {
        code: '220000',
        name: '吉林省',
        child: [
            {
                code: '220100',
                name: '长春市',
                child: [
                    { code: '220102', name: '南关区' },
                    { code: '220104', name: '朝阳区' },
                ],
            },
        ],
    },
    {
        code: '130000',
        name: '河北省',
        child: [
            {
                code: '130100',
                name: '石家庄市',
                child: [
                    { code: '130102', name: '长安区' },
                    { code: '130104', name: '桥西区' },
                ],
            },
        ],
    },
    {
        code: '140000',
        name: '山西省',
        child: [
            {
                code: '140100',
                name: '太原市',
                child: [
                    { code: '140105', name: '小店区' },
                    { code: '140106', name: '迎泽区' },
                ],
            },
        ],
    },
    {
        code: '150000',
        name: '内蒙古自治区',
        child: [
            {
                code: '150100',
                name: '呼和浩特市',
                child: [
                    { code: '150102', name: '新城区' },
                    { code: '150105', name: '赛罕区' },
                ],
            },
        ],
    },
    {
        code: '340000',
        name: '安徽省',
        child: [
            {
                code: '340100',
                name: '合肥市',
                child: [
                    { code: '340103', name: '庐阳区' },
                    { code: '340104', name: '蜀山区' },
                ],
            },
        ],
    },
    {
        code: '360000',
        name: '江西省',
        child: [
            {
                code: '360100',
                name: '南昌市',
                child: [
                    { code: '360102', name: '东湖区' },
                    { code: '360113', name: '红谷滩区' },
                ],
            },
        ],
    },
    {
        code: '410000',
        name: '河南省',
        child: [
            {
                code: '410100',
                name: '郑州市',
                child: [
                    { code: '410102', name: '中原区' },
                    { code: '410105', name: '金水区' },
                ],
            },
        ],
    },
    {
        code: '430000',
        name: '湖南省',
        child: [
            {
                code: '430100',
                name: '长沙市',
                child: [
                    { code: '430102', name: '芙蓉区' },
                    { code: '430104', name: '岳麓区' },
                ],
            },
        ],
    },
    {
        code: '450000',
        name: '广西壮族自治区',
        child: [
            {
                code: '450100',
                name: '南宁市',
                child: [
                    { code: '450103', name: '青秀区' },
                    { code: '450107', name: '西乡塘区' },
                ],
            },
        ],
    },
    {
        code: '460000',
        name: '海南省',
        child: [
            {
                code: '460100',
                name: '海口市',
                child: [
                    { code: '460106', name: '龙华区' },
                    { code: '460108', name: '美兰区' },
                ],
            },
            {
                code: '460200',
                name: '三亚市',
                child: [
                    { code: '460203', name: '吉阳区' },
                    { code: '460204', name: '天涯区' },
                ],
            },
        ],
    },
    {
        code: '520000',
        name: '贵州省',
        child: [
            {
                code: '520100',
                name: '贵阳市',
                child: [
                    { code: '520102', name: '南明区' },
                    { code: '520115', name: '观山湖区' },
                ],
            },
        ],
    },
    {
        code: '530000',
        name: '云南省',
        child: [
            {
                code: '530100',
                name: '昆明市',
                child: [
                    { code: '530102', name: '五华区' },
                    { code: '530103', name: '盘龙区' },
                ],
            },
        ],
    },
    {
        code: '540000',
        name: '西藏自治区',
        child: [
            {
                code: '540100',
                name: '拉萨市',
                child: [
                    { code: '540102', name: '城关区' },
                    { code: '540103', name: '堆龙德庆区' },
                ],
            },
        ],
    },
    {
        code: '620000',
        name: '甘肃省',
        child: [
            {
                code: '620100',
                name: '兰州市',
                child: [
                    { code: '620102', name: '城关区' },
                    { code: '620103', name: '七里河区' },
                ],
            },
        ],
    },
    {
        code: '630000',
        name: '青海省',
        child: [
            {
                code: '630100',
                name: '西宁市',
                child: [
                    { code: '630103', name: '城中区' },
                    { code: '630104', name: '城西区' },
                ],
            },
        ],
    },
    {
        code: '640000',
        name: '宁夏回族自治区',
        child: [
            {
                code: '640100',
                name: '银川市',
                child: [
                    { code: '640104', name: '兴庆区' },
                    { code: '640106', name: '金凤区' },
                ],
            },
        ],
    },
    {
        code: '650000',
        name: '新疆维吾尔自治区',
        child: [
            {
                code: '650100',
                name: '乌鲁木齐市',
                child: [
                    { code: '650102', name: '天山区' },
                    { code: '650103', name: '沙依巴克区' },
                ],
            },
        ],
    },
    { code: '710000', name: '台湾省' },
    {
        code: '810000',
        name: '香港特别行政区',
        child: [
            { code: '810001', name: '香港岛' },
            { code: '810002', name: '九龙' },
            { code: '810003', name: '新界' },
        ],
    },
    {
        code: '820000',
        name: '澳门特别行政区',
        child: [
            { code: '820001', name: '澳门半岛' },
            { code: '820002', name: '离岛' },
        ],
    },
];
function toCascadeTreeOptions(nodes) {
    return (nodes || []).map((n) => {
        const rawChildren = Array.isArray(n.child) ? n.child : Array.isArray(n.children) ? n.children : undefined;
        return {
            label: String(n.name ?? n.label ?? n.code ?? n.value ?? ''),
            value: String(n.code ?? n.value ?? n.name ?? n.label ?? ''),
            ...(rawChildren?.length ? { children: toCascadeTreeOptions(rawChildren) } : {}),
        };
    });
}
function buildAdjacencyMap(nodes) {
    const tree = {};
    function walk(parent, list) {
        tree[parent] = list.map((opt) => ({ adcode: String(opt.code), name: opt.name }));
        for (const opt of list) {
            if (opt.child?.length) {
                walk(String(opt.code), opt.child);
            }
        }
    }
    walk('root', nodes);
    return tree;
}
/**
 * 基于轻量省市区（或自定义 OptionItem 树）构造标准按级异步 FetchLinkageFn。
 * 仅供未注入宿主接口时的默认示意兜底；data=null 表示已达叶子层级。
 */
function createDefaultLinkageFetcher(options, delayMs = 0) {
    const source = options?.length ? options : exports.DEFAULT_CN_REGIONS;
    const tree = buildAdjacencyMap(source);
    return async (params) => {
        if (delayMs > 0)
            await new Promise((r) => setTimeout(r, delayMs));
        const parent = params.town_code ||
            params.district_code ||
            params.city_code ||
            params.province_code ||
            'root';
        const list = tree[parent];
        if (!list || list.length === 0)
            return { data: null };
        return { data: list };
    };
}
